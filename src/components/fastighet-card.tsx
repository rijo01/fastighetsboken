import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

export type FastighetCardData = {
  slug: string;
  beteckning: string;
  kommun: string;
  trakt?: string | null;
  arealKvm?: number | null;
  fastighetstyp?: string | null;
};

export function FastighetCard({ data }: { data: FastighetCardData }) {
  return (
    <Link href={`/fastighet/${data.slug}`} className="group block">
      <Card className="transition-shadow group-hover:shadow-md">
        <CardContent className="flex flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-semibold leading-tight">
                {data.beteckning}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {data.kommun}
                {data.trakt ? ` · ${data.trakt}` : ""}
              </div>
            </div>
            {data.fastighetstyp && (
              <Badge variant="secondary" className="shrink-0">
                {data.fastighetstyp}
              </Badge>
            )}
          </div>
          {typeof data.arealKvm === "number" && (
            <div className="text-sm text-muted-foreground">
              {new Intl.NumberFormat("sv-SE").format(data.arealKvm)} m²
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
