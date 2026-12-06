import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      ad_soyad?: string;
      eposta?: string;
      birim?: string;
      mesaj?: string;
    };

    const ad_soyad = body.ad_soyad?.trim() ?? "";
    const eposta = body.eposta?.trim() ?? "";
    const birim = body.birim?.trim() ?? "";
    const mesaj = body.mesaj?.trim() ?? "";

    if (!ad_soyad || !eposta || !birim || !mesaj) {
      return NextResponse.json(
        { error: "Lütfen tüm alanları doldurun." },
        { status: 400 }
      );
    }

    if (ad_soyad.length > 120 || eposta.length > 160 || mesaj.length > 2000) {
      return NextResponse.json(
        { error: "Alan uzunlukları sınırını aştı." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("basvurular").insert({
      ad_soyad,
      eposta,
      birim,
      mesaj,
      durum: "yeni",
    });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Başvuru kaydedilirken bir hata oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("POST /api/basvurular error:", err);
    return NextResponse.json(
      { error: "İstek işlenemedi." },
      { status: 500 }
    );
  }
}