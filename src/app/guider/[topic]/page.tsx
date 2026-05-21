import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const dynamic = "force-static";
export const revalidate = 86400;

type Params = Promise<{ topic: string }>;

export async function generateStaticParams(): Promise<Array<{ topic: string }>> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { topic } = await params;
  const namn = decodeURIComponent(topic).replace(/-/g, " ");
  return {
    title: `Guide: ${namn}`,
    description: `Guide om ${namn} – fastigheter, lagfarter, beteckningar och mer.`,
  };
}

export default async function GuidePage({ params }: { params: Params }) {
  const { topic } = await params;
  const namn = decodeURIComponent(topic).replace(/-/g, " ");

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { href: "/", label: "Hem" },
          { href: "/guider", label: "Guider" },
          { href: `/guider/${topic}`, label: namn },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight capitalize">
        {namn}
      </h1>
      <p className="mt-4 text-muted-foreground">
        Den här guiden fylls med innehåll från redaktionen.
      </p>
    </article>
  );
}
