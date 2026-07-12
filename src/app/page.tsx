import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";

const stats = [
  {
    number: "68%",
    label:
      "of Google searches now end without a click. The old playbook is gone.",
  },
  {
    number: "57%",
    label:
      "of Gen X professionals are considering an industry change — more than any other generation.",
  },
  {
    number: "49%",
    label:
      "of workers 50+ want AI training. Only 12% have gotten any. Nobody is coming to train you.",
  },
];

const pillars = [
  {
    title: "A Real Skills Library",
    body: "Not prompts you copy and paste. Production skills — the same GEO audits, LinkedIn systems, and business agents Ryan runs his own companies on. You install them, run them, and rebuild them for your clients.",
  },
  {
    title: "The Rebirth Curriculum",
    body: "Six modules that take you from 'AI scares me' to running your own agent systems: Past the Fear, Knowledge Base First, Skills Beat Prompts, Agents That Work, The Rebirth, Ship & Earn.",
  },
  {
    title: "Two Live Sessions a Month",
    body: "A Build Session where you bring your blocker and we fix it live, and a Show & Tell where members present findings. You don't lurk here. You build, you present, you sharpen.",
  },
  {
    title: "A Room of Peers, Not Fans",
    body: "Designers, SEOs, and business owners with 20+ years of experience rebuilding their lane. Collaboration is the culture: find a partner, trade skills, ship together.",
  },
];

const forWho = [
  {
    who: "Graphic Designers",
    pain: "Design job postings are down double digits since image AI shipped. Your taste and client instincts are not replaceable — your production layer is. Move up the stack.",
  },
  {
    who: "SEOs",
    pain: "Zero-click search broke the traffic economy. The winners are moving from rankings to AI visibility — GEO. You already understand search. Learn the new engine.",
  },
  {
    who: "Business Owners",
    pain: "76% of small businesses now use AI, but almost none have real systems. While competitors paste prompts, you'll run agents with guardrails that actually compound.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-24">
          <p className="font-mono text-sm uppercase tracking-widest text-ember">
            GenX Rebirth — a membership by AI with Rye
          </p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            You are not behind.
            <br />
            <span className="text-ember">You are early.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-smoke">
            I need to talk to you directly. You spent 20-plus years getting
            good at your craft, and now every headline says a machine does it
            cheaper. Here&apos;s what the headlines miss: your experience is
            the one thing AI can&apos;t generate — it just needs a new
            delivery system. I rebuilt my career after cancer, at midlife,
            by building AI systems instead of fearing them. This membership
            is where I teach you to do the same.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/pricing"
              className="rounded-md bg-ember px-6 py-3 text-base font-bold text-background hover:bg-ember-deep"
            >
              Become a Founding Member — $149/mo
            </Link>
            <Link
              href="/ethics"
              className="text-sm font-semibold text-smoke underline-offset-4 hover:text-foreground hover:underline"
            >
              Read The Code first →
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-line bg-panel">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.number}>
                <p className="text-4xl font-bold text-ember">{s.number}</p>
                <p className="mt-2 text-sm leading-relaxed text-smoke">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Who it's for */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-bold tracking-tight">
            Built for the reinventors
          </h2>
          <p className="mt-3 max-w-2xl text-smoke">
            This is not an &quot;intro to ChatGPT&quot; course. It&apos;s a
            working membership for experienced professionals whose industries
            moved — and who intend to move faster.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {forWho.map((f) => (
              <div
                key={f.who}
                className="rounded-lg border border-line bg-panel p-6"
              >
                <h3 className="text-lg font-bold text-ember">{f.who}</h3>
                <p className="mt-3 text-sm leading-relaxed text-smoke">
                  {f.pain}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What's inside */}
        <section id="inside" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">
              What&apos;s inside
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-lg border border-line p-6"
                >
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-smoke">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The teacher */}
        <section className="border-t border-line bg-panel">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">
              Who&apos;s teaching
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-smoke">
              <p>
                I&apos;m Ryan Cunningham — Rye the AI Guy. Thirty-five years
                in business: motorcycle retail in 1990s London, GM of Ducati
                Manhattan, 25 years of SEO and e-commerce, co-founder of
                Logoclothz and Ready Plan Grow.
              </p>
              <p>
                Then a rare lung tumor stopped everything. Eighteen months of
                recovery became eighteen months of going deep on AI. I came
                back and rebuilt my businesses on agent systems I designed
                myself — a six-agent Matrix that runs a real e-commerce
                company, a knowledge base with 8,000 entries, and a library of
                70+ production skills.
              </p>
              <p>
                I don&apos;t teach theory. I teach what I run. Here&apos;s the
                data, here&apos;s what we did, here&apos;s why it matters —
                you&apos;ll have the information, and you&apos;ll make
                informed decisions. I will never ask you to just trust me.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center">
            <h2 className="text-4xl font-bold tracking-tight">
              The fear doesn&apos;t go away by waiting.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-smoke">
              It goes away by building. Founding membership is $149/month,
              capped while sessions stay small enough that I know your name
              and your project.
            </p>
            <Link
              href="/pricing"
              className="mt-8 inline-block rounded-md bg-ember px-8 py-4 text-lg font-bold text-background hover:bg-ember-deep"
            >
              Start Your Rebirth
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
