"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export type BasvuruKaydi = {
  id: string;
  ad_soyad: string;
  eposta: string;
  birim: string;
  mesaj: string;
  durum: string;
  created_at: string;
};

export default function AdminDashboardClient({
  authenticated,
  initialBasvurular,
}: {
  authenticated: boolean;
  initialBasvurular: BasvuruKaydi[];
}) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [items, setItems] = useState<BasvuruKaydi[]>(initialBasvurular);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error || "Giriş başarısız.");
        return;
      }
      router.refresh();
    } catch {
      setLoginError("Bağlantı hatası oluştu.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  async function handleStatusChange(id: string, durum: string) {
    const res = await fetch(`/api/admin/basvurular/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ durum }),
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, durum } : item))
      );
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/basvurular/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#080F1C] px-6 py-24 text-white">
        <div className="mx-auto max-w-md border border-white/10 bg-[#0B1424] p-8">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            AERO 26 YÖNETİM PANELİ
          </p>
          <h1 className="mt-2 text-3xl font-black">
            ADMİN GİRİŞİ<span className="text-orange-500">.</span>
          </h1>
          <p className="mt-3 text-xs leading-6 text-gray-400">
            Ekip başvurularını görüntülemek ve yönetmek için yetkili hesabınla
            giriş yap.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            {loginError && (
              <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-300">
                KULLANICI ADI
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-300">
                ŞİFRE
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-orange-500 py-3.5 text-sm font-bold text-black transition hover:bg-orange-400 disabled:opacity-60"
            >
              {loggingIn ? "GİRİŞ YAPILIYOR..." : "GİRİŞ YAP →"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
              AERO 26 BAŞVURU YÖNETİMİ
            </p>
            <h1 className="mt-2 text-3xl font-black md:text-5xl">
              GELEN BAŞVURULAR ({items.length})<span className="text-orange-500">.</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="border border-white/20 px-5 py-2.5 text-xs font-bold text-gray-200 transition hover:border-orange-500 hover:text-orange-500"
          >
            ÇIKIŞ YAP
          </button>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 border border-white/10 bg-[#0B1424] p-10 text-center text-sm text-gray-400">
            Henüz kayıtlı başvuru bulunmuyor.
          </div>
        ) : (
          <div className="mt-10 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="border border-white/10 bg-[#0B1424] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-black text-white">
                        {item.ad_soyad}
                      </h2>
                      <span className="border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-xs font-bold text-orange-400">
                        {item.birim}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-gray-400">
                      {item.eposta} •{" "}
                      {new Date(item.created_at).toLocaleString("tr-TR")}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={item.durum}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className="border border-white/15 bg-[#080F1C] px-3 py-1.5 text-xs font-bold text-white outline-none focus:border-orange-500"
                    >
                      <option value="yeni">Yeni</option>
                      <option value="inceleniyor">İnceleniyor</option>
                      <option value="onaylandi">Onaylandı</option>
                      <option value="reddedildi">Reddedildi</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-300 transition hover:bg-red-500/20"
                    >
                      Sil
                    </button>
                  </div>
                </div>

                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-gray-300">
                  {item.mesaj}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}