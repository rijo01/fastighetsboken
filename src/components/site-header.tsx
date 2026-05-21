import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="mx-auto max-w-[1400px] px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-lg tracking-tight">
          fastighetsboken<span className="text-accent">.se</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href="/karta"
            className="text-foreground/80 hover:text-accent transition-colors"
          >
            Karta
          </Link>
          <Link
            href="/kommun"
            className="text-foreground/80 hover:text-accent transition-colors"
          >
            Kommuner
          </Link>
          <Link
            href="/guider"
            className="text-foreground/80 hover:text-accent transition-colors"
          >
            Guider
          </Link>
        </nav>
        <Link
          href="/sok"
          className="flex items-center gap-3 bg-surface border border-border hover:border-accent transition-colors rounded-lg px-3 py-1.5 text-sm text-muted-foreground"
        >
          <span>Sök fastighet</span>
          <kbd className="font-mono text-xs">⌘K</kbd>
        </Link>
      </div>
    </header>
  );
}
