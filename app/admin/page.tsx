import { Suspense } from "react";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import AdminDashboardClient, { BasvuruKaydi } from "./AdminDashboardClient";

async function AdminContent() {
  const authenticated = await isAdminAuthenticated();

  let basvurular: BasvuruKaydi[] = [];
  if (authenticated) {
    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("basvurular")
      .select("id, ad_soyad, eposta, birim, mesaj, durum, created_at")
      .order("created_at", { ascending: false });

    basvurular = (data as BasvuruKaydi[] | null) ?? [];
  }

  return (
    <AdminDashboardClient
      authenticated={authenticated}
      initialBasvurular={basvurular}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-8">Yükleniyor...</div>}>
      <AdminContent />
    </Suspense>
  );
}