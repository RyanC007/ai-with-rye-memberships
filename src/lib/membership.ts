import { createClient } from "@/lib/supabase/server";

export type MembershipStatus =
  | "active"
  | "trialing"
  | "comped"
  | "past_due"
  | "canceled"
  | "inactive";

export async function getMembership() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { user: null, status: "inactive" as MembershipStatus };

  const { data } = await supabase
    .from("portal_memberships")
    .select("status, plan, current_period_end")
    .eq("user_id", user.id)
    .maybeSingle();

  const status = (data?.status ?? "inactive") as MembershipStatus;
  return { user, status, membership: data };
}

export function isActive(status: MembershipStatus) {
  return status === "active" || status === "trialing" || status === "comped";
}
