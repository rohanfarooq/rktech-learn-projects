"use client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
  const router = useRouter();
  async function signOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }
  return (
    <button onClick={signOut} className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-100">
      Sign out
    </button>
  );
}
