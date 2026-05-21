import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { createClient } = await import("@/lib/supabase/server");
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.trim();

  if (!q || q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json({ results: [] });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fastighet")
    .select("slug, beteckning, kommun, trakt, areal_kvm, fastighetstyp")
    .or(`beteckning.ilike.%${q}%,kommun.ilike.%${q}%`)
    .limit(20);

  if (error) {
    return NextResponse.json({ results: [], error: error.message }, { status: 500 });
  }

  return NextResponse.json({ results: data ?? [] });
}
