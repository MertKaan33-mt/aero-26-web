import { isAdminAuthenticated } from "@/lib/admin-auth";
export const dynamic = "force-dynamic";
export const revalidate = 0;
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import AdminDashboardClient, { BasvuruKaydi } from "./AdminDashboardClient";

export default async function AdminPage() {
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