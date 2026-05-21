import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const dynamic = "force-static";
export const revalidate = 86400;

type Params = Promise<{ kommun: string }>;

export async function generateStaticParams(): Promise<Array<{ kommun: string }>> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { kommun } = await params;
  const namn = decodeURIComponent(kommun);
  return {
    title: `${namn} kommun – fastigheter`,
    description: `Utforska fastigheter, trakter och adresser i ${namn} kommun.`,
  };
}

export default async function KommunPage({ params }: { params: Params }) {
  const { kommun } = await params;
  const namn = decodeURIComponent(kommun);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { href: "/", label: "Hem" },
          { href: `/kommun/${kommun}`, label: namn },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight capitalize">
        {namn} kommun
      </h1>
      <p className="mt-2 text-muted-foreground">
        Översikt över fastigheter, trakter och adresser i {namn} kommun.
        Datakälla: Lantmäteriet.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Trakter</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trakter laddas när data är importerad från Lantmäteriet.
        </p>
      </section>
    </div>
  );
}
