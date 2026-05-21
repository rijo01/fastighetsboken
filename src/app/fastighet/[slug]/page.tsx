import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FastighetMap } from "@/components/fastighet-map";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SITE_URL } from "@/lib/site";
import { kommunSlug } from "@/lib/slug";

export const dynamic = "force-static";
export const revalidate = 86400;

type Params = Promise<{ slug: string }>;

type FastighetData = {
  slug: string;
  beteckning: string;
  kommun: string;
  kommunKod?: string;
  lan?: string;
  trakt?: string;
  block?: number;
  enhet?: number | null;
  arealKvm?: number | null;
  fastighetstyp?: string | null;
  primaryAdress?: string | null;
  centroid?: [number, number] | null;
  registreradDatum?: string | null;
  senastAndrad?: string | null;
};

async function getFastighet(slug: string): Promise<FastighetData | null> {
  // Placeholder — fylls från Supabase när data finns
  void slug;
  return null;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = await getFastighet(slug);

  if (!f) {
    return {
      title: "Fastighet",
      description: "Information om svensk fastighet.",
    };
  }

  const arealStr =
    typeof f.arealKvm === "number"
      ? `${new Intl.NumberFormat("sv-SE").format(f.arealKvm)} m²`
      : "okänd areal";

  return {
    title: `${f.beteckning} – ${f.kommun}`,
    description: `Fastigheten ${f.beteckning} i ${f.kommun}. Areal: ${arealStr}. Adresser, byggnader, karta och nyckelfakta.`,
    alternates: {
      canonical: `${SITE_URL}/fastighet/${slug}`,
    },
    openGraph: {
      title: `${f.beteckning} – ${f.kommun} | fastighetsboken.se`,
      description: `Information om fastigheten ${f.beteckning} i ${f.kommun}.`,
      type: "article",
    },
  };
}

export default async function FastighetPage({ params }: { params: Params }) {
  const { slug } = await params;
  const f = await getFastighet(slug);

  if (!f) notFound();

  const arealFmt =
    typeof f.arealKvm === "number"
      ? new Intl.NumberFormat("sv-SE").format(f.arealKvm)
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: f.beteckning,
    address: {
      "@type": "PostalAddress",
      addressCountry: "SE",
      addressLocality: f.kommun,
      addressRegion: f.lan,
    },
    ...(f.centroid && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: f.centroid[1],
        longitude: f.centroid[0],
      },
    }),
  };

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Hem",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: f.kommun,
        item: `${SITE_URL}/kommun/${kommunSlug(f.kommun)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: f.beteckning,
        item: `${SITE_URL}/fastighet/${slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Hem" },
          {
            href: `/kommun/${kommunSlug(f.kommun)}`,
            label: f.kommun,
          },
          { href: `/fastighet/${slug}`, label: f.beteckning },
        ]}
      />

      <header className="mt-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{f.beteckning}</h1>
            {f.primaryAdress && (
              <p className="mt-1 text-muted-foreground">{f.primaryAdress}</p>
            )}
          </div>
          {f.fastighetstyp && <Badge>{f.fastighetstyp}</Badge>}
        </div>
      </header>

      <section className="mt-6">
        <FastighetMap
          center={f.centroid ?? undefined}
          zoom={f.centroid ? 16 : 4}
        />
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Nyckelfakta</h2>
        <Card className="mt-3">
          <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
            <Fact label="Beteckning" value={f.beteckning} />
            <Fact label="Kommun" value={f.kommun} />
            {f.lan && <Fact label="Län" value={f.lan} />}
            {f.trakt && <Fact label="Trakt" value={f.trakt} />}
            {arealFmt && <Fact label="Areal" value={`${arealFmt} m²`} />}
            {f.registreradDatum && (
              <Fact label="Registrerad" value={f.registreradDatum} />
            )}
            {f.senastAndrad && (
              <Fact label="Senast ändrad" value={f.senastAndrad} />
            )}
          </CardContent>
        </Card>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Adresser</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Inga adresser kopplade ännu.
        </p>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Byggnader</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Inga byggnader registrerade ännu.
        </p>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Kopplingar</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Företag och bostadsrättsföreningar kopplade till fastigheten visas
          här när data finns.
        </p>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Områdesinfo</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Information om{" "}
          <Link
            href={`/kommun/${kommunSlug(f.kommun)}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {f.kommun}
          </Link>{" "}
          och dess fastighetsmarknad.
        </p>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Om fastigheten</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          {f.beteckning} är en fastighet i {f.kommun}
          {f.lan ? `, ${f.lan}` : ""}. Datakällan är Lantmäteriets
          fastighetsregister.
        </p>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-xl font-semibold">Vanliga frågor</h2>
        <div className="mt-4 space-y-4">
          <Faq
            q={`Var ligger ${f.beteckning}?`}
            a={`Fastigheten ligger i ${f.kommun}${f.lan ? `, ${f.lan}` : ""}.`}
          />
          <Faq
            q="Vem äger fastigheten?"
            a="Aktuell ägare framgår av Lantmäteriets fastighetsregister. fastighetsboken.se visar inte personuppgifter om enskilda ägare."
          />
          <Faq
            q="Hur stor är fastigheten?"
            a={
              arealFmt
                ? `Arealen är ${arealFmt} m² enligt Lantmäteriet.`
                : "Areal saknas i datakällan."
            }
          />
        </div>
      </section>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 font-medium">{value}</div>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-lg border p-4">
      <summary className="cursor-pointer list-none font-medium">
        {q}
        <span className="float-right text-muted-foreground group-open:rotate-180 transition-transform">
          ▾
        </span>
      </summary>
      <p className="mt-3 text-sm text-muted-foreground">{a}</p>
    </details>
  );
}
