import Link from "next/link";
import { Map, BookOpen, MapPin } from "lucide-react";
import { SearchBar } from "@/components/search-bar";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight hover:opacity-80"
        >
          fastighetsboken<span className="text-muted-foreground">.se</span>
        </Link>

        <div className="hidden flex-1 md:block">
          <SearchBar compact />
        </div>

        <nav className="ml-auto hidden items-center gap-6 text-sm md:flex">
          <Link
            href="/karta"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <Map className="h-4 w-4" />
            Karta
          </Link>
          <Link
            href="/kommun"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <MapPin className="h-4 w-4" />
            Kommuner
          </Link>
          <Link
            href="/guider"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <BookOpen className="h-4 w-4" />
            Guider
          </Link>
        </nav>

        <details className="ml-auto md:hidden">
          <summary className="cursor-pointer list-none rounded-md p-2 hover:bg-muted">
            <span className="sr-only">Meny</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </summary>
          <div className="absolute right-4 top-16 flex w-48 flex-col gap-1 rounded-md border bg-background p-2 shadow-md">
            <Link href="/karta" className="rounded px-3 py-2 hover:bg-muted">
              Karta
            </Link>
            <Link href="/kommun" className="rounded px-3 py-2 hover:bg-muted">
              Kommuner
            </Link>
            <Link href="/guider" className="rounded px-3 py-2 hover:bg-muted">
              Guider
            </Link>
            <Link href="/sok" className="rounded px-3 py-2 hover:bg-muted">
              Sök
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
