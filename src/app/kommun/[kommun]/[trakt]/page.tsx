import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const dynamic = "force-static";
export const revalidate = 86400;

type Params = Promise<{ kommun: string; trakt: string }>;

export async function generateStaticParams(): Promise<
  Array<{ kommun: string; trakt: string }>
> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { kommun, trakt } = await params;
  const kommunNamn = decodeURIComponent(kommun);
  const traktNamn = decodeURIComponent(trakt);
  return {
    title: `${traktNamn} – ${kommunNamn} kommun`,
    description: `Fastigheter i trakten ${traktNamn} i ${kommunNamn} kommun.`,
  };
}

export default async function TraktPage({ params }: { params: Params }) {
  const { kommun, trakt } = await params;
  const kommunNamn = decodeURIComponent(kommun);
  const traktNamn = decodeURIComponent(trakt);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { href: "/", label: "Hem" },
          { href: `/kommun/${kommun}`, label: kommunNamn },
          { href: `/kommun/${kommun}/${trakt}`, label: traktNamn },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight capitalize">
        {traktNamn}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Fastigheter i trakten {traktNamn}, {kommunNamn} kommun.
      </p>
    </div>
  );
}
