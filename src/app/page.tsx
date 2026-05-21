import Link from "next/link";
import { SearchBar } from "@/components/search-bar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { POPULARA_KOMMUNER } from "@/lib/site";
import { kommunSlug } from "@/lib/slug";
import { Search, MapPin, Map as MapIcon, BookOpen } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              Datakälla: Lantmäteriet
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Sveriges fastighetsregister
              <span className="block text-muted-foreground">
                sök bland 3,2 miljoner fastigheter
              </span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Hitta fastighetsbeteckning, adress, areal, byggnader och
              områdesinfo. Helt gratis, helt på svenska.
            </p>
            <div className="mt-8">
              <SearchBar />
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            <Link href="/sok?typ=beteckning" className="group">
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <CardContent className="flex flex-col items-start gap-2 p-6">
                  <Search className="h-6 w-6 text-primary" />
                  <div className="font-semibold">Sök på beteckning</div>
                  <p className="text-sm text-muted-foreground">
                    t.ex. <em>Gamla stan 1:25</em>
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/sok?typ=adress" className="group">
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <CardContent className="flex flex-col items-start gap-2 p-6">
                  <MapPin className="h-6 w-6 text-primary" />
                  <div className="font-semibold">Sök på adress</div>
                  <p className="text-sm text-muted-foreground">
                    t.ex. <em>Drottninggatan 12, Stockholm</em>
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/karta" className="group">
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <CardContent className="flex flex-col items-start gap-2 p-6">
                  <MapIcon className="h-6 w-6 text-primary" />
                  <div className="font-semibold">Bläddra karta</div>
                  <p className="text-sm text-muted-foreground">
                    Klicka på en fastighet för detaljer.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            Populära kommuner
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Klicka för att utforska fastigheter i din kommun.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {POPULARA_KOMMUNER.map((k) => (
              <Link
                key={k}
                href={`/kommun/${kommunSlug(k)}`}
                className="inline-flex items-center rounded-full border bg-background px-4 py-2 text-sm shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {k}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Vad är en fastighetsbeteckning?
              </h2>
              <p className="mt-4 text-muted-foreground">
                En fastighetsbeteckning är en unik identifikation för varje
                fastighet i Sverige. Den består av kommun, trakt, block och
                ibland enhet — t.ex. <em>Stockholm Gamla stan 1:25</em>.
                Beteckningen används i lagfarter, köpekontrakt och vid kontakt
                med Lantmäteriet.
              </p>
              <p className="mt-4">
                <Link
                  href="/guider/vad-ar-fastighetsbeteckning"
                  className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                >
                  <BookOpen className="h-4 w-4" />
                  Läs hela guiden
                </Link>
              </p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="text-sm font-semibold text-muted-foreground">
                  Exempel
                </div>
                <div className="mt-2 font-mono text-lg">
                  Stockholm Gamla stan 1:25
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>
                    <strong>Kommun:</strong> Stockholm
                  </li>
                  <li>
                    <strong>Trakt:</strong> Gamla stan
                  </li>
                  <li>
                    <strong>Block:</strong> 1
                  </li>
                  <li>
                    <strong>Enhet:</strong> 25
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
