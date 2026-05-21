import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-surface overflow-hidden">
      <div className="absolute -bottom-32 -right-32 font-display font-bold text-[24rem] leading-none text-foreground/[0.03] pointer-events-none select-none">
        F
      </div>
      <div className="relative mx-auto max-w-[1400px] px-8 py-24 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <Link
            href="/"
            className="font-display font-bold text-2xl tracking-tight"
          >
            fastighetsboken<span className="text-accent">.se</span>
          </Link>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Sveriges fastighetsregister online. Sök bland 3,2 miljoner
            fastigheter på beteckning, adress eller karta.
          </p>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
            Mapping Sweden — anno 2026
          </div>
        </div>
        <div className="space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Utforska
          </div>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/sok"
                className="hover:text-accent transition-colors"
              >
                Sök fastighet
              </Link>
            </li>
            <li>
              <Link
                href="/karta"
                className="hover:text-accent transition-colors"
              >
                Interaktiv karta
              </Link>
            </li>
            <li>
              <Link
                href="/kommun"
                className="hover:text-accent transition-colors"
              >
                Alla kommuner
              </Link>
            </li>
            <li>
              <Link
                href="/guider"
                className="hover:text-accent transition-colors"
              >
                Guider
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Information
          </div>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/om"
                className="hover:text-accent transition-colors"
              >
                Om oss
              </Link>
            </li>
            <li>
              <Link
                href="/integritet"
                className="hover:text-accent transition-colors"
              >
                Integritet
              </Link>
            </li>
            <li>
              <Link
                href="/kontakt"
                className="hover:text-accent transition-colors"
              >
                Kontakt
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-border">
        <div className="mx-auto max-w-[1400px] px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© 2026 fastighetsboken.se</div>
          <div className="font-mono">
            Datakälla: Lantmäteriet · CC BY 4.0 · SWEREF 99 TM
          </div>
        </div>
      </div>
    </footer>
  );
}
