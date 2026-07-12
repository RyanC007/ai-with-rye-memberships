# GenX Rebirth — Membership Portal

The membership site for **GenX Rebirth**, the $149/month community by Ryan Cunningham (AI with Rye) for experienced professionals — graphic designers, SEOs, business owners — rebuilding their careers with AI skills and agent systems.

Live product pillars:

- **Rebirth Curriculum** — 6 modules / 18 lessons (Past the Fear → Ship & Earn)
- **Skills Library** — member-facing subset of Ryan's 70+ production skill library
- **Two live sessions a month** — Build Session (1st Wed) + Show & Tell (3rd Wed), with RSVP and presenter sign-up
- **Community** — wins / asks / show / collab posts and a member directory built for collaboration
- **The Code** — the ethics page: human-in-the-loop, own your systems, evidence over hype

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind 4)
- Supabase — auth (email magic link) + Postgres with RLS (project: RyansBrain, all portal tables prefixed `portal_`)
- Stripe — $149/mo subscription via Checkout + webhook sync

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in the missing secrets
npm run dev
```

### Environment variables

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Already filled in `.env.example` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Already filled (publishable key — safe in browser) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API. Server-only; used by the Stripe webhook. |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys |
| `STRIPE_WEBHOOK_SECRET` | Created when you add the webhook endpoint (below) |
| `STRIPE_PRICE_ID` | Create a Product "GenX Rebirth — Founding Member" with a $149.00/month recurring price; copy the `price_...` id |
| `NEXT_PUBLIC_SITE_URL` | The deployed URL, e.g. `https://portal.aiwithrye.com` |

### Stripe setup (one time)

1. Create product **GenX Rebirth — Founding Member**, recurring **$149.00 USD / month**.
2. Add a webhook endpoint pointing to `https://<your-domain>/api/stripe/webhook` with events:
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`.
3. Put the signing secret in `STRIPE_WEBHOOK_SECRET`.

### Supabase setup

Schema + seed already applied as migrations `genx_rebirth_portal_schema` and `genx_rebirth_portal_seed` on the RyansBrain project. Access control:

- Anyone can create an account (magic link) — but all member content is gated by RLS through `portal_is_active_member()`, which checks `portal_memberships.status IN ('active','trialing','comped')`.
- The Stripe webhook (service role) is the only writer to `portal_memberships`.
- To comp yourself or a guest: `update portal_memberships set status='comped' ...` (insert the row with the user's auth id).

In Supabase Auth settings, add the deployed URL (and `http://localhost:3000`) to **Redirect URLs** so magic links work.

## Membership flow

1. Visitor hits the landing page → `/pricing` → logs in via magic link (`/login`).
2. Non-active members see the portal shell with an **Activate — $149/mo** banner → `POST /api/checkout` → Stripe Checkout.
3. Webhook writes `portal_memberships` → RLS unlocks lessons, skills, meetups, community.
4. `Manage billing` on `/account` opens the Stripe billing portal (upgrade/cancel).

## Business plan

See [`docs/BUSINESS-PLAN.md`](docs/BUSINESS-PLAN.md) for the research-backed positioning, pricing rationale, growth channels, and launch sequence.
