import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const ALLOWED_STATUS = new Set(["yeni", "inceleniyor", "onaylandi", "reddedildi"]);

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as { durum?: string };
  const durum = body.durum ?? "";

  if (!ALLOWED_STATUS.has(durum)) {
    return NextResponse.json({ error: "Geçersiz durum." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("basvurular")
    .update({ durum })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: "Güncellenemedi." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const { id } = await context.params;
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("basvurular").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: "Silinemedi." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}