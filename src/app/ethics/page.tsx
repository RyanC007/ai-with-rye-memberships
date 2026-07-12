import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";

const code = [
  {
    rule: "Humans stay in the loop.",
    detail:
      "AI handles the volume. Humans handle the judgment. Every system we build in this community has a human review gate. We don't ship slop, and we don't automate away accountability.",
  },
  {
    rule: "Own your systems. Stop renting your intelligence.",
    detail:
      "Your context is your competitive moat. We build knowledge bases and skills YOU own — portable across tools, not locked in a vendor's box. The AI is not the product. You are.",
  },
  {
    rule: "Evidence over hype.",
    detail:
      "Nobody here says 'trust me.' We say: here's the data, here's what we did, here's what happened — including what failed. Bold claims require receipts.",
  },
  {
    rule: "Transparency, including the ugly parts.",
    detail:
      "Showing a shiny result while hiding the unglamorous infrastructure is a form of lying. We document the good, the bad, and the ugly, because that's what actually teaches.",
  },
  {
    rule: "No shortcuts sold as strategies.",
    detail:
      "Consistency and self-accountability build careers. These things don't happen overnight, and anyone who says otherwise is selling you something. We encourage, but we don't lie.",
  },
  {
    rule: "Complete work, delivered as promised.",
    detail:
      "In this room, done means done. We hold each other accountable to stated frameworks and promises — that's the culture that makes Show & Tell worth attending.",
  },
  {
    rule: "Lift as you climb.",
    detail:
      "Everyone here was once staring at a blank prompt feeling stupid. Nobody gets mocked for a beginner question. Recognizing potential in people before they see it themselves is the whole point.",
  },
];

export default function EthicsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-6 pb-20 pt-24">
          <p className="font-mono text-sm uppercase tracking-widest text-ember">
            The Code
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            What this community believes
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-smoke">
            Every membership says they have values. Here are ours, written
            down, so you can hold us to them. If any of this reads wrong to
            you, this isn&apos;t your room — and that&apos;s okay.
          </p>

          <div className="mt-12 space-y-8">
            {code.map((c, i) => (
              <div key={c.rule} className="flex gap-5">
                <span className="font-mono text-2xl font-bold text-ember">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-xl font-bold">{c.rule}</h2>
                  <p className="mt-2 leading-relaxed text-smoke">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-line bg-panel p-8 text-center">
            <p className="text-lg font-semibold">
              Sound like your kind of room?
            </p>
            <Link
              href="/pricing"
              className="mt-4 inline-block rounded-md bg-ember px-6 py-3 font-bold text-background hover:bg-ember-deep"
            >
              Join GenX Rebirth
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
