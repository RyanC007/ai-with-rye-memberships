import Link from "next/link";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: lesson } = await supabase
    .from("portal_lessons")
    .select("id, title, summary, content_md, module_id")
    .eq("slug", slug)
    .maybeSingle();

  if (!lesson) notFound();

  const { data: prog } = await supabase
    .from("portal_lesson_progress")
    .select("lesson_id")
    .eq("user_id", user!.id)
    .eq("lesson_id", lesson.id)
    .maybeSingle();

  async function toggleComplete() {
    "use server";
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: existing } = await supabase
      .from("portal_lesson_progress")
      .select("lesson_id")
      .eq("user_id", user.id)
      .eq("lesson_id", lesson!.id)
      .maybeSingle();

    if (existing) {
      await supabase
        .from("portal_lesson_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("lesson_id", lesson!.id);
    } else {
      await supabase
        .from("portal_lesson_progress")
        .insert({ user_id: user.id, lesson_id: lesson!.id });
    }
    revalidatePath(`/dashboard/lessons/${slug}`);
    revalidatePath("/dashboard/lessons");
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/dashboard/lessons"
        className="text-sm text-smoke hover:text-foreground"
      >
        ← All lessons
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{lesson.title}</h1>
      <p className="mt-3 text-lg text-smoke">{lesson.summary}</p>

      <div className="mt-8 whitespace-pre-wrap rounded-lg border border-line bg-panel p-6 leading-relaxed">
        {lesson.content_md}
      </div>

      <form action={toggleComplete} className="mt-8">
        <button
          type="submit"
          className={
            prog
              ? "rounded-md border border-ember px-6 py-3 font-bold text-ember hover:bg-ember/10"
              : "rounded-md bg-ember px-6 py-3 font-bold text-background hover:bg-ember-deep"
          }
        >
          {prog ? "✓ Completed — click to undo" : "Mark as complete"}
        </button>
      </form>
    </article>
  );
}
