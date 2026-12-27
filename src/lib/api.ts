// import { authClient } from "@/lib/auth-client";

// export const API_URL = (
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
// ).replace(/\/+$/, "");

// /**
//  * Fetches a signed JWT from Better Auth (`/api/auth/token`).
//  * The Express backend verifies it against the JWKS at `/api/auth/jwks`.
//  */
// export async function getAuthToken(): Promise<string | null> {
//   const { data, error } = await authClient.$fetch<{ token: string }>("/token", {
//     method: "GET",
//   });

//   if (error || !data?.token) {
//     return null;
//   }

//   return data.token;
// }

// /**
//  * Drop-in replacement for `fetch` that attaches
//  * `Authorization: Bearer <jwt>` to protected backend requests.
//  */
// export async function authFetch(
//   input: string | URL,
//   init: RequestInit = {}
// ): Promise<Response> {
//   const token = await getAuthToken();
//   const headers = new Headers(init.headers);

//   if (token) {
//     headers.set("Authorization", `Bearer ${token}`);
//   }

//   return fetch(input, {
//     ...init,
//     headers,
//     credentials: "include",
//   });
// }



import { authClient } from "@/lib/auth-client";

// Automatically select the backend URL based on the environment.
const backendUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000"
    : process.env.NEXT_PUBLIC_API_URL ||
      "https://pixelmart-server-pink.vercel.app";

export const API_URL = backendUrl.replace(/\/+$/, "");

/**
 * Fetches a signed JWT from Better Auth (`/api/auth/token`).
 * The Express backend verifies it against the JWKS at `/api/auth/jwks`.
 */
export async function getAuthToken(): Promise<string | null> {
  const { data, error } = await authClient.$fetch<{ token: string }>("/token", {
    method: "GET",
  });

  if (error || !data?.token) {
    return null;
  }

  return data.token;
}

/**
 * Drop-in replacement for fetch that attaches
 * Authorization: Bearer <jwt> to protected backend requests.
 */
export async function authFetch(
  input: string | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = await getAuthToken();
  const headers = new Headers(init.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(input, {
    ...init,
    headers,
    credentials: "include",
  });
}
