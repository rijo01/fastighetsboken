import type { Metadata } from "next";
import { SearchBar } from "@/components/search-bar";
import { FastighetCard, type FastighetCardData } from "@/components/fastighet-card";

export const metadata: Metadata = {
  title: "Sök fastighet",
  description:
    "Sök bland Sveriges 3,2 miljoner fastigheter på beteckning, adress eller kommun.",
};

type SearchParams = Promise<{
  q?: string;
  typ?: string;
}>;

export default async function SokPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q, typ } = await searchParams;
  const query = q?.trim() ?? "";

  const results: FastighetCardData[] = [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Sök fastighet</h1>
      <p className="mt-2 text-muted-foreground">
        Beteckning, adress eller kommun – vi söker bland 3,2 miljoner svenska
        fastigheter.
      </p>

      <div className="mt-6">
        <SearchBar defaultValue={query} />
      </div>

      {query ? (
        <div className="mt-10">
          <div className="text-sm text-muted-foreground">
            Resultat för <span className="font-medium text-foreground">"{query}"</span>
            {typ ? ` · filter: ${typ}` : ""}
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
              Inga resultat ännu — sökmotorn aktiveras när data har laddats från
              Lantmäteriet.
            </div>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {results.map((r) => (
                <FastighetCard key={r.slug} data={r} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          Börja med att skriva en beteckning eller adress ovan.
        </div>
      )}
    </div>
  );
}
