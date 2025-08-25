import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day (every day the session will be updated)
  },
  secret: process.env.BETTER_AUTH_SECRET || "fallback-secret-for-development",
  trustedOrigins: [
    process.env.NODE_ENV === "production" 
      ? process.env.BETTER_AUTH_URL || "http://localhost:3000"
      : "http://localhost:3000"
  ],
});

export type Session = typeof auth.$Infer.Session.session & {
  user: typeof auth.$Infer.Session.user;
};
export type User = typeof auth.$Infer.Session.user;