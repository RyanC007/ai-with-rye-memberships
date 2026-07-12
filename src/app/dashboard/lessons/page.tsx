import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function LessonsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: modules }, { data: lessons }, { data: progress }] =
    await Promise.all([
      supabase.from("portal_modules").select("*").order("sort"),
      supabase
        .from("portal_lessons")
        .select("id, module_id, slug, title, summary, sort")
        .order("sort"),
      supabase
        .from("portal_lesson_progress")
        .select("lesson_id")
        .eq("user_id", user!.id),
    ]);

  const done = new Set((progress ?? []).map((p) => p.lesson_id));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">The Rebirth Curriculum</h1>
        <p className="mt-2 max-w-2xl text-smoke">
          Six modules, in order. Each one ends with something you build and
          can present at Show &amp; Tell.
        </p>
      </div>

      {(!modules || modules.length === 0) && (
        <p className="rounded-lg border border-line bg-panel p-6 text-smoke">
          Lessons unlock with an active membership.
        </p>
      )}

      {(modules ?? []).map((mod, i) => {
        const modLessons = (lessons ?? []).filter(
          (l) => l.module_id === mod.id
        );
        return (
          <section
            key={mod.id}
            className="rounded-lg border border-line bg-panel p-6"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-2xl font-bold text-ember">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-xl font-bold">{mod.title}</h2>
                <p className="mt-1 text-sm text-smoke">{mod.tagline}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2">
              {modLessons.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/dashboard/lessons/${l.slug}`}
                    className="flex items-center gap-3 rounded-md border border-line px-4 py-3 hover:border-ember"
                  >
                    <span
                      className={
                        done.has(l.id)
                          ? "text-ember"
                          : "text-smoke"
                      }
                    >
                      {done.has(l.id) ? "✓" : "○"}
                    </span>
                    <div>
                      <p className="font-semibold">{l.title}</p>
                      <p className="text-xs text-smoke">{l.summary}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
