import Link from "next/link";
import { getSession } from "@/lib/session";
import SignOutButton from "./SignOutButton";

export default async function Header() {
  const session = await getSession();
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          🚀 LaunchPad
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {session ? (
            <>
              <Link href="/dashboard" className="font-medium hover:underline">Dashboard</Link>
              <span className="hidden text-slate-500 sm:inline">{session.user.email}</span>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="font-medium hover:underline">Sign in</Link>
              <Link href="/sign-up" className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700">
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

// Shown for a split second while the real header checks who is logged in
export function HeaderFallback() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          🚀 LaunchPad
        </Link>
      </nav>
    </header>
  );
}
