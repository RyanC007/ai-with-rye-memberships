import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const kinds = [
  { value: "win", label: "Win" },
  { value: "ask", label: "Ask" },
  { value: "show", label: "Show" },
  { value: "collab", label: "Collab" },
];

export default async function CommunityPage() {
  const supabase = await createClient();

  const { data: posts } = await supabase
    .from("portal_posts")
    .select("id, user_id, kind, title, body, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  const authorIds = [...new Set((posts ?? []).map((p) => p.user_id))];
  const { data: authors } = authorIds.length
    ? await supabase
        .from("portal_profiles")
        .select("id, display_name, discipline")
        .in("id", authorIds)
    : { data: [] };
  const authorMap = new Map((authors ?? []).map((a) => [a.id, a]));

  async function createPost(formData: FormData) {
    "use server";
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const title = String(formData.get("title") ?? "").trim();
    const body = String(formData.get("body") ?? "").trim();
    const kind = String(formData.get("kind") ?? "win");
    if (!title) return;

    await supabase.from("portal_posts").insert({
      user_id: user.id,
      kind,
      title,
      body,
    });
    revalidatePath("/dashboard/community");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Community</h1>
        <p className="mt-2 max-w-2xl text-smoke">
          Share a win, ask for help, show what you built, or find a collab
          partner. The culture here: specific beats vague, and receipts beat
          claims.
        </p>
      </div>

      <form
        action={createPost}
        className="space-y-3 rounded-lg border border-line bg-panel p-6"
      >
        <div className="flex flex-wrap gap-3">
          <select
            name="kind"
            className="rounded-md border border-line bg-background px-3 py-2 text-sm focus:border-ember focus:outline-none"
          >
            {kinds.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="title"
            required
            placeholder="Title — e.g. 'First GEO audit delivered, client said yes'"
            className="min-w-64 flex-1 rounded-md border border-line bg-background px-3 py-2 text-sm placeholder:text-smoke/50 focus:border-ember focus:outline-none"
          />
        </div>
        <textarea
          name="body"
          rows={3}
          placeholder="Details. What did you do, what happened, what did you learn?"
          className="w-full rounded-md border border-line bg-background px-3 py-2 text-sm placeholder:text-smoke/50 focus:border-ember focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-ember px-5 py-2 text-sm font-bold text-background hover:bg-ember-deep"
        >
          Post
        </button>
      </form>

      <div className="space-y-4">
        {(posts ?? []).map((p) => {
          const author = authorMap.get(p.user_id);
          return (
            <article
              key={p.id}
              className="rounded-lg border border-line bg-panel p-5"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-smoke">
                <span className="rounded bg-line px-2 py-0.5 font-mono uppercase text-ember">
                  {p.kind}
                </span>
                <span className="font-semibold text-foreground">
                  {author?.display_name || "Member"}
                </span>
                {author?.discipline && <span>· {author.discipline}</span>}
                <span>
                  ·{" "}
                  {new Date(p.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <h2 className="mt-2 font-bold">{p.title}</h2>
              {p.body && (
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-smoke">
                  {p.body}
                </p>
              )}
            </article>
          );
        })}
        {(!posts || posts.length === 0) && (
          <p className="rounded-lg border border-line bg-panel p-6 text-smoke">
            No posts yet — or the community unlocks with an active membership.
          </p>
        )}
      </div>
    </div>
  );
}
