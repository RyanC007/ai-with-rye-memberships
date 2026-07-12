import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function SiteNav() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight">
            GenX<span className="text-ember">Rebirth</span>
          </span>
          <span className="hidden text-xs text-smoke sm:inline">
            by AI with Rye
          </span>
        </Link>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/#inside" className="text-smoke hover:text-foreground">
            What&apos;s Inside
          </Link>
          <Link href="/ethics" className="text-smoke hover:text-foreground">
            The Code
          </Link>
          <Link href="/pricing" className="text-smoke hover:text-foreground">
            Pricing
          </Link>
          {user ? (
            <Link
              href="/dashboard"
              className="rounded-md bg-ember px-4 py-2 font-semibold text-background hover:bg-ember-deep"
            >
              Portal
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-md border border-line px-4 py-2 font-semibold hover:border-ember hover:text-ember"
            >
              Member Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
