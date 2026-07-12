import { createClient } from "@/lib/supabase/server";

const suiteLabels: Record<string, string> = {
  geo: "GEO — AI Visibility",
  rpg: "Business Systems",
  linkedin: "LinkedIn Rebrand",
  ops: "Operations",
  creator: "Skill Building",
};

export default async function SkillsPage() {
  const supabase = await createClient();
  const { data: skills } = await supabase
    .from("portal_skills")
    .select("slug, name, suite, category, summary, outcomes, level")
    .order("sort", { ascending: true });

  const bySuite = new Map<string, NonNullable<typeof skills>>();
  for (const s of skills ?? []) {
    const list = bySuite.get(s.suite) ?? [];
    list.push(s);
    bySuite.set(s.suite, list);
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Skills Library</h1>
        <p className="mt-2 max-w-2xl text-smoke">
          A prompt works once. A skill works every time. These are drawn from
          the production library that runs Ryan&apos;s businesses — install
          them, run them, then rebuild them for your own clients.
        </p>
      </div>

      {(!skills || skills.length === 0) && (
        <p className="rounded-lg border border-line bg-panel p-6 text-smoke">
          The skills library unlocks with an active membership.
        </p>
      )}

      {[...bySuite.entries()].map(([suite, list]) => (
        <section key={suite}>
          <h2 className="text-xl font-bold text-ember">
            {suiteLabels[suite] ?? suite}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {list.map((s) => (
              <div
                key={s.slug}
                className="rounded-lg border border-line bg-panel p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold">{s.name}</h3>
                  <span className="rounded bg-line px-2 py-0.5 font-mono text-xs uppercase text-smoke">
                    {s.level}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-smoke">
                  {s.summary}
                </p>
                <p className="mt-3 text-xs text-smoke">
                  <span className="font-semibold text-ember">You get: </span>
                  {s.outcomes}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
