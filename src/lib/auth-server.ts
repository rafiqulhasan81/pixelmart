import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
    // Bypass the cookie cache here so dashboard role checks always see the
    // latest role written to the database (e.g. after admin approval).
    query: {
      disableCookieCache: true,
    },
  });

  if (!session) {
    return null;
  }

  return session.user;
}

/**
 * Returns the signed JWT for the current session so Server Components,
 * Server Actions or Route Handlers can call the Express backend with
 * `Authorization: Bearer <token>`.
 */
export async function getServerAuthToken() {
  try {
    const { token } = await auth.api.getToken({
      headers: await headers(),
    });

    return token ?? null;
  } catch {
    return null;
  }
}
