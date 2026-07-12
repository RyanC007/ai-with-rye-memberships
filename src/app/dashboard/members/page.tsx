import { createClient } from "@/lib/supabase/server";

export default async function MembersPage() {
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("portal_profiles")
    .select(
      "id, display_name, headline, discipline, bio, linkedin_url, website_url, open_to_collab"
    )
    .order("created_at", { ascending: true });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Member Directory</h1>
        <p className="mt-2 max-w-2xl text-smoke">
          Designers, SEOs, and operators rebuilding their lane. Look for the
          collab badge — those members are actively looking for partners.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(members ?? [])
          .filter((m) => m.display_name)
          .map((m) => (
            <div
              key={m.id}
              className="rounded-lg border border-line bg-panel p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold">{m.display_name}</h2>
                {m.open_to_collab && (
                  <span className="rounded-full border border-ember px-2 py-0.5 text-xs font-semibold text-ember">
                    Open to collab
                  </span>
                )}
              </div>
              {m.discipline && (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-smoke">
                  {m.discipline}
                </p>
              )}
              {m.headline && <p className="mt-2 text-sm">{m.headline}</p>}
              {m.bio && (
                <p className="mt-2 text-sm leading-relaxed text-smoke">
                  {m.bio}
                </p>
              )}
              <div className="mt-3 flex gap-4 text-xs">
                {m.linkedin_url && (
                  <a
                    href={m.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ember hover:underline"
                  >
                    LinkedIn
                  </a>
                )}
                {m.website_url && (
                  <a
                    href={m.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ember hover:underline"
                  >
                    Website
                  </a>
                )}
              </div>
            </div>
          ))}
        {(!members || members.length === 0) && (
          <p className="rounded-lg border border-line bg-panel p-6 text-smoke md:col-span-2 lg:col-span-3">
            The directory unlocks with an active membership.
          </p>
        )}
      </div>
    </div>
  );
}
