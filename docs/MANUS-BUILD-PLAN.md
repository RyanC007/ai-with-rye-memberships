# Build Plan for Manus — GenX Rebirth Portal Deployment & aiwithrye.com Integration

You are the execution layer. This document is your complete work order for
(1) deploying the GenX Rebirth membership portal to a dedicated VM and
(2) integrating it into the existing aiwithrye.com Astro site.

Follow phases in order. Each phase ends with an acceptance check. Stop and
report to Ryan at every ⛔ HUMAN GATE — do not proceed past one without
explicit approval.

---

## Context (read first)

- **Product:** GenX Rebirth — $149/mo membership at `rebirth.aiwithrye.com`.
- **Code:** `github.com/RyanC007/ai-with-rye-memberships`, branch
  `claude/genx-rebirth-membership-portal-8ap9pq`. Next.js 16 + Tailwind 4.
- **Database:** Supabase project "RyansBrain" (`ugcqrptwxkwqlnzgjqir`).
  Schema + seed ALREADY APPLIED (migrations `genx_rebirth_portal_schema`,
  `genx_rebirth_portal_seed`). All portal tables are prefixed `portal_` and
  RLS-gated via `portal_is_active_member()`.
- **Billing:** Stripe Checkout subscription + webhook at
  `/api/stripe/webhook` that writes `portal_memberships`.
- **Topology:** three separate machines, three jobs. Do not cross them.

| Machine | Job | Your permissions here |
|---|---|---|
| Portal VM (new) | Runs the portal | Full — this is your build target |
| Astro VM | Serves aiwithrye.com | Phase 4 content edits ONLY |
| The Construct | Ryan's agent server | ⛔ DO NOT TOUCH |

## Hard guardrails

1. **Never** modify, drop, or write to existing RyansBrain tables
   (`ryan_knowledge_base`, `sdr_leads`, `aeo_*`). Portal work touches
   `portal_*` tables only — and even those only via the app, not direct SQL.
2. **Never** print, log, or commit secrets. `.env.local` stays on the portal
   VM with `chmod 600`. The repo's `.gitignore` already excludes it.
3. **Never** change Nginx config, certs, or DNS for the apex `aiwithrye.com`.
   You are adding a subdomain, not altering the main site's serving path.
4. All Astro site changes go through git with a diff Ryan can review —
   no live-editing files on the Astro VM outside the site's repo/deploy flow.

---

## Phase 1 — Provision the portal VM

1. Confirm target VM (Ryan supplies IP/SSH access). It must NOT be the
   Astro VM or The Construct.
2. Install runtime:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo bash -
   sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx git
   ```
3. DNS: create A record `rebirth.aiwithrye.com` → portal VM IP.

**Accept when:** `node --version` ≥ v20 on the VM and
`dig +short rebirth.aiwithrye.com` returns the VM's IP.

## Phase 2 — Deploy the portal

Follow `deploy/DEPLOY.md` in the repo exactly. Summary:

1. Clone to `/var/www/genx-rebirth`, checkout the branch above.
2. `cp .env.example .env.local && chmod 600 .env.local`, fill in:
   - `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Settings → API)
   - `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET` (Phase 3)
   - `NEXT_PUBLIC_SITE_URL=https://rebirth.aiwithrye.com`
3. `npm ci && npm run build`
4. Install `deploy/genx-rebirth.service` → systemd, enable + start.
5. Install `deploy/nginx-rebirth.conf` → Nginx, then
   `certbot --nginx -d rebirth.aiwithrye.com`.

**Accept when:** `curl -I https://rebirth.aiwithrye.com` returns 200 with a
valid cert, and `journalctl -u genx-rebirth` shows a clean start.

## Phase 3 — Stripe & Supabase configuration

⛔ **HUMAN GATE — money.** Present each step to Ryan before executing in
live mode. Build and verify everything in **Stripe test mode first**.

1. Stripe: create product **"GenX Rebirth — Founding Member"**, recurring
   **$149.00 USD/month**. Record the `price_...` id → `STRIPE_PRICE_ID`.
2. Stripe: add webhook endpoint
   `https://rebirth.aiwithrye.com/api/stripe/webhook` with events:
   `checkout.session.completed`, `customer.subscription.created`,
   `customer.subscription.updated`, `customer.subscription.deleted`.
   Signing secret → `STRIPE_WEBHOOK_SECRET`, then
   `sudo systemctl restart genx-rebirth`.
3. Supabase: Auth → URL Configuration → add
   `https://rebirth.aiwithrye.com` to Redirect URLs.

**Accept when (test mode):** a test checkout with card `4242 4242 4242 4242`
flips `portal_memberships.status` to `active` and the test user can open
`/dashboard/lessons` and see content.

## Phase 4 — aiwithrye.com integration (Astro site)

Content-only changes, delivered as a reviewable diff:

1. **Nav:** add "GenX Rebirth" linking to `https://rebirth.aiwithrye.com`.
2. **CTA blocks** on `/learn` and `/manifesto`: 2–3 sentences in Ryan's
   voice ("You are not behind. You are early.") linking to the portal.
   Do not rewrite existing lesson content.
3. **llms.txt:** add an entry describing GenX Rebirth and its URL.
4. **Schema:** in the site's JSON-LD, add the portal URL to the Person/
   WebSite `sameAs`/related links so AI engines connect the entities.
5. **Build Log post (draft only):** announce the founding cohort —
   Ryan writes/approves the final copy. ⛔ HUMAN GATE — publishing.

**Accept when:** Astro build passes, diff approved by Ryan, deployed via the
site's normal deploy flow, and the nav link resolves on production.

## Phase 5 — End-to-end verification

Run the full journey and report results as a checklist:

1. `aiwithrye.com` nav → portal landing page loads.
2. `/login` magic link arrives, lands on `/dashboard`.
3. Logged-out `/dashboard` → redirects to `/login`.
4. Test-mode checkout → membership activates → lessons, skills, meetups,
   community, and member directory all render content.
5. RSVP to a meetup; toggle a lesson complete; create a community post.
6. Stripe billing portal opens from `/account`.
7. `certbot renew --dry-run` succeeds; `systemctl is-enabled genx-rebirth`
   returns `enabled`; reboot test brings the portal back automatically.

⛔ **HUMAN GATE — go-live.** Only after Ryan signs off on the checklist:
switch Stripe to live keys, re-run check 4 with a real card, refund it, and
report completion.

## Ongoing (post-launch)

- Updates: `git pull && npm ci && npm run build && sudo systemctl restart genx-rebirth`.
- Monitor `journalctl -u genx-rebirth` for webhook failures; a failed
  webhook means a paying member locked out — alert Ryan immediately.
- Never run schema changes against RyansBrain without Ryan's approval.
