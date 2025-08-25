import { auth } from "./config";
import { headers } from "next/headers";

/**
 * Get the current session on the server side
 * This function can be used in server components and API routes
 */
export async function getServerSession() {
  const headersList = await headers();
  
  return await auth.api.getSession({
    headers: headersList,
  });
}

/**
 * Require authentication for server-side operations
 * Throws an error if the user is not authenticated
 */
export async function requireAuth() {
  const session = await getServerSession();
  
  if (!session) {
    throw new Error("Authentication required");
  }
  
  return session;
}