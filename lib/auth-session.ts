import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getSession() {
  return auth.api.getSession({
    headers: await headers()
  });
}

export async function requireSession() {
  const session = await getSession();
  if (!session) {
    notFound();
  }
  return session;
}
