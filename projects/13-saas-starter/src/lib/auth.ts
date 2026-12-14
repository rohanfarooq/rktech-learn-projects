import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

const github =
  process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
    ? { github: { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET } }
    : {};

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: github,
  user: {
    additionalFields: {
      // users can't set these themselves (input: false)
      plan: { type: "string", defaultValue: "free", input: false },
      stripeCustomerId: { type: "string", required: false, input: false },
    },
  },
  plugins: [nextCookies()], // lets server actions set the login cookie
});

export const githubEnabled = Boolean(process.env.GITHUB_CLIENT_ID);
