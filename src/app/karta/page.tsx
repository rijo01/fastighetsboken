import type { Metadata } from "next";
import { FastighetMap } from "@/components/fastighet-map";

export const metadata: Metadata = {
  title: "Karta – Sveriges fastigheter",
  description:
    "Bläddra bland Sveriges fastigheter på en interaktiv karta. Zooma in och klicka för detaljer.",
};

export default function KartaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Interaktiv karta</h1>
      <p className="mt-2 text-muted-foreground">
        Sveriges fastigheter visualiserade på en karta. Datakälla:
        Lantmäteriet (CC BY 4.0).
      </p>

      <div className="mt-6">
        <FastighetMap height="600px" />
      </div>
    </div>
  );
}
