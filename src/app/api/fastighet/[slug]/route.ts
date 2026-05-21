import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { createClient } = await import("@/lib/supabase/server");
  const { slug } = await params;

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json({ fastighet: null }, { status: 200 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fastighet")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ fastighet: null }, { status: 404 });
  }

  return NextResponse.json({ fastighet: data });
}
