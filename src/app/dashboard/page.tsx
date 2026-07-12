import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getMembership, isActive } from "@/lib/membership";

export default async function DashboardHome() {
  const supabase = await createClient();
  const { user, status } = await getMembership();
  const active = isActive(status);

  const [{ data: meetups }, { data: posts }, { data: profile }] =
    await Promise.all([
      supabase
        .from("portal_meetups")
        .select("id, title, kind, starts_at, duration_minutes")
        .gte("starts_at", new Date().toISOString())
        .order("starts_at", { ascending: true })
        .limit(2),
      supabase
        .from("portal_posts")
        .select("id, kind, title, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
      supabase
        .from("portal_profiles")
        .select("display_name")
        .eq("id", user!.id)
        .maybeSingle(),
    ]);

  const name = profile?.display_name || user?.email?.split("@")[0] || "member";

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {name}.</h1>
        <p className="mt-2 text-smoke">
          {active
            ? "You don't lurk here. Pick a lesson, run a skill, or sign up to present."
            : "Activate your membership above to unlock everything."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-line bg-panel p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Next live sessions</h2>
            <Link
              href="/dashboard/meetups"
              className="text-sm text-ember hover:underline"
            >
              All meetups →
            </Link>
          </div>
          <ul className="mt-4 space-y-4">
            {(meetups ?? []).map((m) => (
              <li key={m.id} className="rounded-md border border-line p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ember">
                  {m.kind === "show_and_tell"
                    ? "Show & Tell"
                    : "Build Session"}
                </p>
                <p className="mt-1 font-semibold">{m.title}</p>
                <p className="mt-1 text-sm text-smoke">
                  {new Date(m.starts_at).toLocaleString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    timeZoneName: "short",
                  })}{" "}
                  · {m.duration_minutes} min
                </p>
              </li>
            ))}
            {(!meetups || meetups.length === 0) && (
              <li className="text-sm text-smoke">
                {active
                  ? "No sessions scheduled yet — check back soon."
                  : "Sessions unlock with an active membership."}
              </li>
            )}
          </ul>
        </section>

        <section className="rounded-lg border border-line bg-panel p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Latest from the community</h2>
            <Link
              href="/dashboard/community"
              className="text-sm text-ember hover:underline"
            >
              Community →
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {(posts ?? []).map((p) => (
              <li key={p.id} className="flex items-baseline gap-3 text-sm">
                <span className="rounded bg-line px-2 py-0.5 font-mono text-xs uppercase text-ember">
                  {p.kind}
                </span>
                <span>{p.title}</span>
              </li>
            ))}
            {(!posts || posts.length === 0) && (
              <li className="text-sm text-smoke">
                {active
                  ? "No posts yet. Be the first — share a win or an ask."
                  : "The community unlocks with an active membership."}
              </li>
            )}
          </ul>
        </section>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <Link
          href="/dashboard/lessons"
          className="rounded-lg border border-line p-6 hover:border-ember"
        >
          <h3 className="font-bold">The Rebirth Curriculum</h3>
          <p className="mt-2 text-sm text-smoke">
            6 modules from Past the Fear to Ship & Earn.
          </p>
        </Link>
        <Link
          href="/dashboard/skills"
          className="rounded-lg border border-line p-6 hover:border-ember"
        >
          <h3 className="font-bold">Skills Library</h3>
          <p className="mt-2 text-sm text-smoke">
            Production skills you can run today.
          </p>
        </Link>
        <Link
          href="/dashboard/meetups"
          className="rounded-lg border border-line p-6 hover:border-ember"
        >
          <h3 className="font-bold">Present Your Findings</h3>
          <p className="mt-2 text-sm text-smoke">
            Claim a Show & Tell slot — presenting is how it sticks.
          </p>
        </Link>
      </section>
    </div>
  );
}
