import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-smoke sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">
            GenX<span className="text-ember">Rebirth</span>
          </p>
          <p className="mt-1">
            Built by Ryan Cunningham — Rye the AI Guy. No hype. No fluff. Real
            systems.
          </p>
        </div>
        <div className="flex gap-6">
          <a
            href="https://aiwithrye.com"
            className="hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            aiwithrye.com
          </a>
          <a
            href="https://readyplangrow.com"
            className="hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ready Plan Grow
          </a>
          <Link href="/ethics" className="hover:text-foreground">
            The Code
          </Link>
        </div>
      </div>
    </footer>
  );
}
