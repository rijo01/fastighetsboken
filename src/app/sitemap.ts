import type { MetadataRoute } from "next";
import { SITE_URL, POPULARA_KOMMUNER } from "@/lib/site";
import { kommunSlug } from "@/lib/slug";

const CHUNK_SIZE = 50_000;
const FASTIGHETER_TOTAL = 3_200_000;
const TOTAL_CHUNKS = Math.ceil(FASTIGHETER_TOTAL / CHUNK_SIZE);

export async function generateSitemaps() {
  // 0 = statiska/landing-URLs
  // 1..TOTAL_CHUNKS = fastigheter chunkade i grupper om 50k
  const ids: Array<{ id: number }> = [{ id: 0 }];
  for (let i = 1; i <= TOTAL_CHUNKS; i++) {
    ids.push({ id: i });
  }
  return ids;
}

export default async function sitemap({
  id,
}: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const chunkId = Number(await id);
  const now = new Date();

  if (chunkId === 0) {
    return [
      {
        url: SITE_URL,
        lastModified: now,
        changeFrequency: "daily",
        priority: 1,
      },
      {
        url: `${SITE_URL}/sok`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.8,
      },
      {
        url: `${SITE_URL}/karta`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      },
      ...POPULARA_KOMMUNER.map((k) => ({
        url: `${SITE_URL}/kommun/${kommunSlug(k)}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    ];
  }

  // Fastighetschunkar – fylls från Supabase när data finns.
  // Returnerar tom array tills dess för att inte generera felaktiga URLs.
  return [];
}
