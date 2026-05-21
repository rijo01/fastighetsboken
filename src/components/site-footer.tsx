import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-lg font-semibold">fastighetsboken.se</div>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Sveriges fastighetsregister online. Sök på beteckning, adress
              eller via karta bland 3,2 miljoner fastigheter.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Datakälla: Lantmäteriet, licens CC BY 4.0.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold">Utforska</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/sok" className="hover:text-foreground">
                  Sök fastighet
                </Link>
              </li>
              <li>
                <Link href="/karta" className="hover:text-foreground">
                  Interaktiv karta
                </Link>
              </li>
              <li>
                <Link href="/kommun" className="hover:text-foreground">
                  Bläddra kommuner
                </Link>
              </li>
              <li>
                <Link href="/guider" className="hover:text-foreground">
                  Guider
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">Om</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/om" className="hover:text-foreground">
                  Om oss
                </Link>
              </li>
              <li>
                <Link href="/integritet" className="hover:text-foreground">
                  Integritetspolicy
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-foreground">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} fastighetsboken.se
        </div>
      </div>
    </footer>
  );
}
