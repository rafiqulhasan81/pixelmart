
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "@/lib/db";

export const auth = betterAuth({
  // Allow both production and local development origins
  trustedOrigins: [
    "https://pixelmart-sooty.vercel.app",
    "http://localhost:3000",
  ],

  database: mongodbAdapter(db, {
    client,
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
});
