import { MongoClient, type Db, type MongoClientOptions } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing from environment variables");
}

const uri: string = mongoUri;

// Extract the database name from the connection string, matching what
// `client.db()` uses (falls back to "test" if the URI has no database path).
const dbName = (() => {
  const pathname = new URL(uri).pathname.replace(/^\/+/, "");
  return pathname ? decodeURIComponent(pathname) : "test";
})();

// Serverless-friendly pool settings. Vercel freezes functions between
// requests, so keep the pool small and let idle/half-open sockets expire.
const clientOptions: MongoClientOptions = {
  maxPoolSize: 10,
  minPoolSize: 0,
  serverSelectionTimeoutMS: 10_000,
  connectTimeoutMS: 10_000,
  socketTimeoutMS: 45_000,
  maxIdleTimeMS: 30_000,
};

type MongoState = {
  client: MongoClient | null;
  clientPromise: Promise<MongoClient> | null;
};

const globalForMongo = globalThis as typeof globalThis & {
  __pixelmartMongo?: MongoState;
};

// Cache on globalThis in every environment (including production) so warm
// serverless invocations reuse one connection pool instead of reconnecting
// on every request.
const state =
  globalForMongo.__pixelmartMongo ??
  (globalForMongo.__pixelmartMongo = {
    client: null,
    clientPromise: null,
  });

function isTopologyOpen(client: MongoClient): boolean {
  const topology = (
    client as unknown as {
      topology?: { isConnected?: () => boolean };
    }
  ).topology;

  if (!topology || typeof topology.isConnected !== "function") {
    return true;
  }

  return topology.isConnected();
}

async function disposeClient(client: MongoClient) {
  try {
    await client.close();
  } catch {
    // Ignore failures while cleaning up an already-dead client.
  }
}

/**
 * Returns a connected MongoClient.
 *
 * A brand-new client is created when:
 *  - no connection has been established yet,
 *  - the previous connection attempt failed (the state is reset so the next
 *    request can retry), or
 *  - the cached client's topology has been closed (for example after a
 *    transient Atlas/network failure or a serverless freeze).
 *
 * Without this reset, a single failed connect leaves the module-scoped
 * MongoClient with a closed topology and every later request on that warm
 * serverless instance fails with `MongoTopologyClosedError` until a cold start.
 */
export function getClient(): Promise<MongoClient> {
  if (state.client && isTopologyOpen(state.client)) {
    return Promise.resolve(state.client);
  }

  if (state.client) {
    const deadClient = state.client;
    state.client = null;
    state.clientPromise = null;
    void disposeClient(deadClient);
  }

  if (!state.clientPromise) {
    const client = new MongoClient(uri, clientOptions);

    const promise = client
      .connect()
      .then(() => {
        if (state.clientPromise === promise) {
          state.client = client;
        }
        return client;
      })
      .catch((error) => {
        if (state.clientPromise === promise) {
          state.clientPromise = null;
          state.client = null;
        } else if (state.client === client) {
          state.client = null;
        }
        void disposeClient(client);
        throw error;
      });

    state.clientPromise = promise;
  }

  return state.clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(dbName);
}

// ==========================================
// Deferred Db / Collection / Cursor proxies
// ==========================================
// Better Auth's MongoDB adapter is built synchronously at module load from a
// `Db` instance, but on serverless we can only connect asynchronously (and may
// need to reconnect later). These proxies forward every adapter call to the
// live connection returned by `getDb()`.

type AnyRecord = Record<PropertyKey, unknown>;

const CURSOR_RETURNING_METHODS = new Set([
  "aggregate",
  "find",
  "listCollections",
  "listIndexes",
  "watch",
]);

function createDeferredCursor(promise: Promise<unknown>): unknown {
  return new Proxy({} as AnyRecord, {
    get(_target, prop) {
      return (...args: unknown[]) =>
        promise.then((cursor) => {
          const value = (cursor as AnyRecord)[prop];
          if (typeof value === "function") {
            return value.apply(cursor, args);
          }
          return value;
        });
    },
  });
}

function createDeferredCollection(name: string): unknown {
  return new Proxy({} as AnyRecord, {
    get(_target, prop) {
      if (prop === "collectionName") {
        return name;
      }

      return (...args: unknown[]) => {
        const result = getDb().then((db) => {
          const collection = db.collection(name);
          const value = (collection as unknown as AnyRecord)[prop];

          if (typeof value === "function") {
            return value.apply(collection, args);
          }

          return value;
        });

        if (typeof prop === "string" && CURSOR_RETURNING_METHODS.has(prop)) {
          return createDeferredCursor(result);
        }

        return result;
      };
    },
  });
}

const deferredDb = new Proxy({} as AnyRecord, {
  get(_target, prop) {
    if (prop === "collection") {
      return (name: string) => createDeferredCollection(name);
    }

    if (prop === "databaseName") {
      return dbName;
    }

    return (...args: unknown[]) => {
      const result = getDb().then((db) => {
        const value = (db as unknown as AnyRecord)[prop];

        if (typeof value === "function") {
          return value.apply(db, args);
        }

        return value;
      });

      if (typeof prop === "string" && CURSOR_RETURNING_METHODS.has(prop)) {
        return createDeferredCursor(result);
      }

      return result;
    };
  },
});

export const db: Db = deferredDb as unknown as Db;
