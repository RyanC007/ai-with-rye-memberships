import Link from "next/link";
import { redirect } from "next/navigation";
import { getMembership, isActive } from "@/lib/membership";

const navItems = [
  { href: "/dashboard", label: "Home" },
  { href: "/dashboard/lessons", label: "Lessons" },
  { href: "/dashboard/skills", label: "Skills" },
  { href: "/dashboard/meetups", label: "Meetups" },
  { href: "/dashboard/community", label: "Community" },
  { href: "/dashboard/members", label: "Members" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, status } = await getMembership();
  if (!user) redirect("/login?next=/dashboard");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link href="/dashboard" className="text-lg font-bold tracking-tight">
            GenX<span className="text-ember">Rebirth</span>{" "}
            <span className="text-xs font-normal text-smoke">Portal</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-smoke hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account"
              className="rounded-md border border-line px-3 py-1.5 text-smoke hover:border-ember hover:text-ember"
            >
              Account
            </Link>
          </nav>
        </div>
      </header>

      {!isActive(status) && (
        <div className="border-b border-ember/40 bg-ember/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-sm">
            <p>
              <span className="font-bold text-ember">
                Your membership isn&apos;t active.
              </span>{" "}
              Complete checkout to unlock lessons, skills, meetups, and the
              community.
            </p>
            <form action="/api/checkout" method="POST">
              <button
                type="submit"
                className="rounded-md bg-ember px-4 py-2 font-bold text-background hover:bg-ember-deep"
              >
                Activate — $149/mo
              </button>
            </form>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        {children}
      </main>
    </div>
  );
}
