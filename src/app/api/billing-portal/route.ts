import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const origin = new URL(request.url).origin;

  if (!user) {
    return NextResponse.redirect(`${origin}/login?next=/account`, 303);
  }

  const { data: membership } = await supabase
    .from("portal_memberships")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership?.stripe_customer_id || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.redirect(`${origin}/account?error=no_billing`, 303);
  }

  const stripe = getStripe();
  const session = await stripe.billingPortal.sessions.create({
    customer: membership.stripe_customer_id,
    return_url: `${origin}/account`,
  });

  return NextResponse.redirect(session.url, 303);
}
