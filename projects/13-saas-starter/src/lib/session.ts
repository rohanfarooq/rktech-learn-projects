import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Read the session on the SERVER. cache() = only once per request.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

// Use this at the top of every protected page and server action.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  return session.user;
}
