import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { db } from "@/lib/db";

const trustedOrigins = [
  // Production + previous production domain
  "https://pixelmart-plum.vercel.app",
  "https://pixelmart-sooty.vercel.app",
  // Local development
  "http://localhost:3000",
];

// Allow preview deployments (their origin differs from BETTER_AUTH_URL).
if (process.env.VERCEL_URL) {
  trustedOrigins.push(`https://${process.env.VERCEL_URL}`);
}

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  // Allow production, preview deployments and local development origins
  trustedOrigins,

  database: mongodbAdapter(db, {
    // Transactions require a long-lived client/session. On serverless the
    // connection can be recreated between requests, so run operations
    // directly against the reconnecting client instead.
    transaction: false,
  }),

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "buyer",
        input: false,
      },

      phone: {
        type: "string",
        required: false,
        input: false,
      },

      city: {
        type: "string",
        required: false,
        input: false,
      },

      address: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },

  // Keeps the session in an HTTP-only cookie so Better Auth APIs
  // (getSession, getToken, ...) work without manual token handling.
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 5 * 24 * 60 * 60,
    },
  },

  // Exposes public keys at /api/auth/jwks and a signed JWT at /api/auth/token.
  // The Express backend verifies every Bearer token against this JWKS.
  plugins: [jwt()],
});
