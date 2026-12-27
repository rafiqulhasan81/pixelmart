import { createAuthClient } from "better-auth/react";
import {
  inferAdditionalFields,
  jwtClient,
} from "better-auth/client/plugins";
import type { auth } from "@/lib/auth";

// Better Auth lives in this Next.js app, so the client talks to the same
// origin (/api/auth) instead of the Express backend.
const baseURL =
  process.env.NEXT_PUBLIC_APP_URL ||
  (typeof window !== "undefined"
    ? window.location.origin
    : "http://localhost:3000");

export const authClient = createAuthClient({
  baseURL,
  plugins: [jwtClient(), inferAdditionalFields<typeof auth>()],
});
