import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

// Maps Stripe subscription state into portal_memberships (service role, bypasses RLS).
async function syncSubscription(subscription: Stripe.Subscription) {
  const userId = subscription.metadata?.supabase_user_id;
  if (!userId) return;

  const admin = createAdminClient();
  const item = subscription.items.data[0];
  const periodEnd = item?.current_period_end;

  await admin.from("portal_memberships").upsert({
    user_id: userId,
    status: subscription.status,
    plan: "founding_member",
    stripe_customer_id: String(subscription.customer),
    stripe_subscription_id: subscription.id,
    current_period_end: periodEnd
      ? new Date(periodEnd * 1000).toISOString()
      : null,
    updated_at: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }

  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature!,
      secret
    );
  } catch {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      if (session.mode === "subscription" && session.subscription) {
        const subscription = await stripe.subscriptions.retrieve(
          String(session.subscription)
        );
        // Ensure user id metadata survives even if subscription_data metadata was dropped.
        if (!subscription.metadata?.supabase_user_id && session.metadata?.supabase_user_id) {
          subscription.metadata = {
            ...subscription.metadata,
            supabase_user_id: session.metadata.supabase_user_id,
          };
        }
        await syncSubscription(subscription);
      }
      break;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      await syncSubscription(event.data.object);
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
