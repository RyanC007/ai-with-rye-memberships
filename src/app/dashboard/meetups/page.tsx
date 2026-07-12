import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export default async function MeetupsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: meetups }, { data: myRsvps }] = await Promise.all([
    supabase
      .from("portal_meetups")
      .select("*")
      .gte("starts_at", new Date().toISOString())
      .order("starts_at"),
    supabase
      .from("portal_rsvps")
      .select("meetup_id, presenting, presentation_topic")
      .eq("user_id", user!.id),
  ]);

  const rsvpMap = new Map((myRsvps ?? []).map((r) => [r.meetup_id, r]));

  async function toggleRsvp(formData: FormData) {
    "use server";
    const meetupId = Number(formData.get("meetup_id"));
    const presenting = formData.get("presenting") === "on";
    const topic = String(formData.get("topic") ?? "");
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: existing } = await supabase
      .from("portal_rsvps")
      .select("meetup_id")
      .eq("meetup_id", meetupId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (existing && formData.get("action") === "cancel") {
      await supabase
        .from("portal_rsvps")
        .delete()
        .eq("meetup_id", meetupId)
        .eq("user_id", user.id);
    } else if (existing) {
      await supabase
        .from("portal_rsvps")
        .update({ presenting, presentation_topic: topic })
        .eq("meetup_id", meetupId)
        .eq("user_id", user.id);
    } else {
      await supabase.from("portal_rsvps").insert({
        meetup_id: meetupId,
        user_id: user.id,
        presenting,
        presentation_topic: topic,
      });
    }
    revalidatePath("/dashboard/meetups");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Live Sessions</h1>
        <p className="mt-2 max-w-2xl text-smoke">
          Two sessions every month. The first Wednesday is a{" "}
          <span className="font-semibold text-foreground">Build Session</span>{" "}
          — bring your blocker. The third Wednesday is{" "}
          <span className="font-semibold text-foreground">
            Show &amp; Tell
          </span>{" "}
          — members present their findings. Presenting is how the learning
          sticks, and every member is expected to take a slot within their
          first 90 days.
        </p>
      </div>

      {(!meetups || meetups.length === 0) && (
        <p className="rounded-lg border border-line bg-panel p-6 text-smoke">
          Sessions unlock with an active membership.
        </p>
      )}

      <div className="space-y-6">
        {(meetups ?? []).map((m) => {
          const mine = rsvpMap.get(m.id);
          return (
            <div
              key={m.id}
              className="rounded-lg border border-line bg-panel p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ember">
                    {m.kind === "show_and_tell"
                      ? "Show & Tell"
                      : "Build Session"}
                  </p>
                  <h2 className="mt-1 text-xl font-bold">{m.title}</h2>
                  <p className="mt-1 text-sm text-smoke">
                    {new Date(m.starts_at).toLocaleString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      timeZoneName: "short",
                    })}{" "}
                    · {m.duration_minutes} minutes
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-smoke">
                    {m.description}
                  </p>
                </div>
                {mine && (
                  <span className="rounded-full border border-ember px-3 py-1 text-xs font-bold text-ember">
                    {mine.presenting ? "Presenting ✓" : "Attending ✓"}
                  </span>
                )}
              </div>

              <form
                action={toggleRsvp}
                className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5"
              >
                <input type="hidden" name="meetup_id" value={m.id} />
                {m.kind === "show_and_tell" && (
                  <>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        name="presenting"
                        defaultChecked={mine?.presenting ?? false}
                        className="accent-amber-500"
                      />
                      I want to present
                    </label>
                    <input
                      type="text"
                      name="topic"
                      placeholder="Presentation topic (optional)"
                      defaultValue={mine?.presentation_topic ?? ""}
                      className="min-w-52 flex-1 rounded-md border border-line bg-background px-3 py-2 text-sm placeholder:text-smoke/50 focus:border-ember focus:outline-none"
                    />
                  </>
                )}
                <button
                  type="submit"
                  className="rounded-md bg-ember px-4 py-2 text-sm font-bold text-background hover:bg-ember-deep"
                >
                  {mine ? "Update RSVP" : "RSVP"}
                </button>
                {mine && (
                  <button
                    type="submit"
                    name="action"
                    value="cancel"
                    className="rounded-md border border-line px-4 py-2 text-sm text-smoke hover:border-red-400 hover:text-red-400"
                  >
                    Cancel RSVP
                  </button>
                )}
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
