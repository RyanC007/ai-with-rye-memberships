import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getMembership, isActive } from "@/lib/membership";

export default async function AccountPage() {
  const supabase = await createClient();
  const { user, status, membership } = await getMembership();
  if (!user) redirect("/login?next=/account");

  const { data: profile } = await supabase
    .from("portal_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  async function saveProfile(formData: FormData) {
    "use server";
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("portal_profiles").upsert({
      id: user.id,
      display_name: String(formData.get("display_name") ?? ""),
      headline: String(formData.get("headline") ?? ""),
      discipline: String(formData.get("discipline") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      linkedin_url: String(formData.get("linkedin_url") ?? ""),
      website_url: String(formData.get("website_url") ?? ""),
      open_to_collab: formData.get("open_to_collab") === "on",
      updated_at: new Date().toISOString(),
    });
    revalidatePath("/account");
    revalidatePath("/dashboard/members");
  }

  const active = isActive(status);

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="text-sm text-smoke hover:text-foreground"
        >
          ← Back to portal
        </Link>
        <form action="/auth/signout" method="POST">
          <button
            type="submit"
            className="text-sm text-smoke hover:text-red-400"
          >
            Sign out
          </button>
        </form>
      </div>

      <h1 className="mt-6 text-3xl font-bold">Account</h1>
      <p className="mt-1 text-sm text-smoke">{user.email}</p>

      <section className="mt-8 rounded-lg border border-line bg-panel p-6">
        <h2 className="text-lg font-bold">Membership</h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm">
              Status:{" "}
              <span
                className={
                  active ? "font-bold text-ember" : "font-bold text-red-400"
                }
              >
                {status}
              </span>
            </p>
            {membership?.current_period_end && (
              <p className="mt-1 text-xs text-smoke">
                Current period ends{" "}
                {new Date(membership.current_period_end).toLocaleDateString()}
              </p>
            )}
          </div>
          {active ? (
            <form action="/api/billing-portal" method="POST">
              <button
                type="submit"
                className="rounded-md border border-line px-4 py-2 text-sm font-semibold hover:border-ember hover:text-ember"
              >
                Manage billing
              </button>
            </form>
          ) : (
            <form action="/api/checkout" method="POST">
              <button
                type="submit"
                className="rounded-md bg-ember px-4 py-2 text-sm font-bold text-background hover:bg-ember-deep"
              >
                Activate membership — $149/mo
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-line bg-panel p-6">
        <h2 className="text-lg font-bold">Your profile</h2>
        <p className="mt-1 text-sm text-smoke">
          This is what other members see in the directory.
        </p>
        <form action={saveProfile} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-semibold">Display name</span>
              <input
                name="display_name"
                defaultValue={profile?.display_name ?? ""}
                className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 focus:border-ember focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="font-semibold">Discipline</span>
              <input
                name="discipline"
                placeholder="Graphic Designer / SEO / Business Owner…"
                defaultValue={profile?.discipline ?? ""}
                className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 placeholder:text-smoke/50 focus:border-ember focus:outline-none"
              />
            </label>
          </div>
          <label className="block text-sm">
            <span className="font-semibold">Headline</span>
            <input
              name="headline"
              placeholder="What you're rebuilding toward"
              defaultValue={profile?.headline ?? ""}
              className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 placeholder:text-smoke/50 focus:border-ember focus:outline-none"
            />
          </label>
          <label className="block text-sm">
            <span className="font-semibold">Bio</span>
            <textarea
              name="bio"
              rows={3}
              defaultValue={profile?.bio ?? ""}
              className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 focus:border-ember focus:outline-none"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-semibold">LinkedIn URL</span>
              <input
                name="linkedin_url"
                defaultValue={profile?.linkedin_url ?? ""}
                className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 focus:border-ember focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="font-semibold">Website URL</span>
              <input
                name="website_url"
                defaultValue={profile?.website_url ?? ""}
                className="mt-1 w-full rounded-md border border-line bg-background px-3 py-2 focus:border-ember focus:outline-none"
              />
            </label>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="open_to_collab"
              defaultChecked={profile?.open_to_collab ?? true}
              className="accent-amber-500"
            />
            I&apos;m open to collaboration — show the badge on my profile
          </label>
          <button
            type="submit"
            className="rounded-md bg-ember px-5 py-2 text-sm font-bold text-background hover:bg-ember-deep"
          >
            Save profile
          </button>
        </form>
      </section>
    </div>
  );
}
