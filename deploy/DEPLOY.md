# Deploying to the portal VM (rebirth.aiwithrye.com)

The portal runs on its own VM, separate from the aiwithrye.com Astro site.
Nothing on the content VM changes.

## Prerequisites (fresh VM)

```bash
# Node 20+ (NodeSource) — skip if already installed
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo bash -
sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx git
node --version   # expect v22.x (v20+ required)
```

## 0. DNS

Add an A record: `rebirth.aiwithrye.com` → **the portal VM's IP** (not the
Astro VM). Wait until it resolves (`dig +short rebirth.aiwithrye.com`).

## 1. Get the code onto the VM

```bash
sudo mkdir -p /var/www/genx-rebirth
sudo chown $USER /var/www/genx-rebirth
git clone https://github.com/RyanC007/ai-with-rye-memberships.git /var/www/genx-rebirth
cd /var/www/genx-rebirth
git checkout claude/genx-rebirth-membership-portal-8ap9pq
```

## 2. Environment

```bash
cp .env.example .env.local
nano .env.local
```

Fill in:
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase Dashboard → Settings → API
- `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET` — see README
- `NEXT_PUBLIC_SITE_URL=https://rebirth.aiwithrye.com`

## 3. Build

```bash
npm ci
npm run build
```

## 4. systemd service

```bash
sudo cp deploy/genx-rebirth.service /etc/systemd/system/
# edit User= if the app dir isn't owned by www-data
sudo systemctl daemon-reload
sudo systemctl enable --now genx-rebirth
curl -I http://127.0.0.1:3001   # expect HTTP 200
```

## 5. Nginx + TLS

```bash
sudo cp deploy/nginx-rebirth.conf /etc/nginx/sites-available/rebirth.aiwithrye.com
sudo ln -s /etc/nginx/sites-available/rebirth.aiwithrye.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d rebirth.aiwithrye.com
```

## 6. Third-party config (one time)

- **Supabase** → Auth → URL Configuration → add
  `https://rebirth.aiwithrye.com` to Redirect URLs (keep localhost too).
- **Stripe** → Developers → Webhooks → endpoint
  `https://rebirth.aiwithrye.com/api/stripe/webhook` with events
  `checkout.session.completed`, `customer.subscription.created`,
  `customer.subscription.updated`, `customer.subscription.deleted`.
  Copy the signing secret into `.env.local` → `STRIPE_WEBHOOK_SECRET`,
  then `sudo systemctl restart genx-rebirth`.

## 7. Updating later

```bash
cd /var/www/genx-rebirth
git pull
npm ci && npm run build
sudo systemctl restart genx-rebirth
```

## Smoke test

- `https://rebirth.aiwithrye.com` → landing page
- `/login` → magic link arrives and lands you on `/dashboard`
- `/dashboard` while logged out → redirects to `/login`
- Stripe test-mode checkout → webhook flips `portal_memberships.status`
  to `active` → lessons/skills/meetups unlock
