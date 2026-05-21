import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const dynamic = "force-static";
export const revalidate = 86400;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Adress – ${decodeURIComponent(slug)}`,
    description: "Information om svensk adress och dess fastighet.",
  };
}

export default async function AdressPage({ params }: { params: Params }) {
  const { slug } = await params;
  const namn = decodeURIComponent(slug).replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { href: "/", label: "Hem" },
          { href: `/adress/${slug}`, label: namn },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{namn}</h1>
      <p className="mt-2 text-muted-foreground">
        Adressdetaljer och koppling till fastighet visas här.
      </p>
    </div>
  );
}
