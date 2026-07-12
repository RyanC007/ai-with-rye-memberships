import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";

const included = [
  "The full Rebirth Curriculum — 6 modules, 18 lessons, updated as Ryan builds",
  "The Skills Library — 20+ production skills at launch, drawn from Ryan's 70+ skill system",
  "2 live sessions every month: Build Session + Show & Tell (recordings included)",
  "The member community: wins, asks, collabs, and a member directory built for partnership",
  "Present your findings and get direct feedback from Ryan and the room",
  "Founding-member price locked for life while your membership stays active",
];

const notIncluded = [
  "Hype, get-rich-quick promises, or 'AI will do everything' theater",
  "A thousand-person community where you're a number",
  "Recycled YouTube content behind a paywall",
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-6 pb-20 pt-24">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            One membership. <span className="text-ember">One price.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-smoke">
            No tiers, no upsell ladder, no &quot;call for enterprise
            pricing.&quot; $149 a month for the whole thing. If the math
            doesn&apos;t work for you after your first month of sessions,
            cancel in two clicks.
          </p>

          <div className="mt-12 rounded-xl border border-ember bg-panel p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">Founding Member</h2>
                <p className="mt-1 text-sm text-smoke">
                  GenX Rebirth — first cohort
                </p>
              </div>
              <p className="text-5xl font-bold">
                $149
                <span className="text-lg font-normal text-smoke">/month</span>
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 text-ember">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-smoke">
                What you will not find here
              </p>
              <ul className="mt-3 space-y-2">
                {notIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-smoke"
                  >
                    <span className="mt-0.5">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/login?next=/dashboard"
              className="mt-8 block rounded-md bg-ember px-6 py-4 text-center text-lg font-bold text-background hover:bg-ember-deep"
            >
              Join GenX Rebirth
            </Link>
            <p className="mt-3 text-center text-xs text-smoke">
              Create your account, then complete checkout. Billing by Stripe.
              Cancel anytime from your account page.
            </p>
          </div>

          <div className="mt-16 space-y-6">
            <h2 className="text-2xl font-bold">Why $149?</h2>
            <div className="space-y-4 leading-relaxed text-smoke">
              <p>
                Because free communities are where learning goes to die. You
                already have 40 open tabs and three unwatched courses. What
                you don&apos;t have is a room that expects you to show up,
                build something, and present it. The price is the commitment
                device — and it keeps the room full of people who are serious.
              </p>
              <p>
                One client project won with the GEO skills pays for a year of
                membership. One workflow you automate pays for it every month
                in hours alone. That&apos;s the math. You&apos;ll be able to
                make an informed decision.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
