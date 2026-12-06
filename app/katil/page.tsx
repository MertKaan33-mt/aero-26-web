"use client";

import { useState, FormEvent } from "react";

export default function KatilPage() {
  const [adSoyad, setAdSoyad] = useState("");
  const [eposta, setEposta] = useState("");
  const [alan, setAlan] = useState("Mekanik ve Aerodinamik");
  const [mesaj, setMesaj] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");
  const [gonderildi, setGonderildi] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    try {
      const res = await fetch("/api/basvurular", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ad_soyad: adSoyad,
          eposta,
          birim: alan,
          mesaj,
        }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setHata(data.error || "Başvuru gönderilirken bir hata oluştu.");
        return;
      }

      setGonderildi(true);
    } catch {
      setHata("Ağ hatası oluştu, lütfen tekrar dene.");
    } finally {
      setYukleniyor(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          AERO 26 İHA TAKIMI • BAŞVURU & İLETİŞİM
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          BİZE KATIL<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Afyon Kocatepe Üniversitesi bünyesinde 4+1 VTOL arama-kurtarma
          İHA&apos;mızı geliştiren ekibimize katılmak veya sponsorluk/iş birliği
          için bizimle iletişime geçebilirsin.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="border border-white/10 bg-[#0B1424] p-8 lg:col-span-2">
            {gonderildi ? (
              <div className="py-8 text-center">
                <div className="text-2xl font-black text-orange-500">
                  Başvurun Alındı!
                </div>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Teşekkürler{" "}
                  <span className="font-bold">{adSoyad || "arkadaşımız"}</span>.
                  Başvurun veritabanına kaydedildi; ekibimiz en kısa sürede
                  seninle iletişime geçecek.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGonderildi(false);
                    setAdSoyad("");
                    setEposta("");
                    setMesaj("");
                  }}
                  className="mt-6 bg-orange-500 px-6 py-3 text-xs font-bold text-black transition hover:bg-orange-400"
                >
                  YENİ BAŞVURU GÖNDER
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {hata && (
                  <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-300">
                    {hata}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300">
                    AD SOYAD
                  </label>
                  <input
                    type="text"
                    required
                    value={adSoyad}
                    onChange={(e) => setAdSoyad(e.target.value)}
                    placeholder="Adın ve soyadın"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300">
                    E-POSTA ADRESİ
                  </label>
                  <input
                    type="email"
                    required
                    value={eposta}
                    onChange={(e) => setEposta(e.target.value)}
                    placeholder="ornek@mail.com"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300">
                    İLGİLENDİĞİN BİRİM
                  </label>
                  <select
                    value={alan}
                    onChange={(e) => setAlan(e.target.value)}
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                  >
                    <option value="Mekanik ve Aerodinamik">
                      Mekanik ve Aerodinamik
                    </option>
                    <option value="Otopilot ve Uçuş Dinamiği">
                      Otopilot ve Uçuş Dinamiği
                    </option>
                    <option value="Elektronik ve Aviyonik">
                      Elektronik ve Aviyonik
                    </option>
                    <option value="Yazılım ve Yapay Zeka">
                      Yazılım ve Yapay Zeka
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-300">
                    KENDİNDEN & HEDEFLERİNDEN BAHSET
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={mesaj}
                    onChange={(e) => setMesaj(e.target.value)}
                    placeholder="Hangi birimde çalışmak, ne öğrenmek veya nasıl katkı sunmak istiyorsun?"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={yukleniyor}
                  className="w-full bg-orange-500 py-4 text-sm font-bold text-black transition hover:bg-orange-400 disabled:opacity-60"
                >
                  {yukleniyor ? "KAYDEDİLİYOR..." : "BAŞVURUYU GÖNDER →"}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-4 border border-white/10 bg-[#0B1424] p-7 text-sm">
            <h2 className="text-base font-black tracking-wider text-orange-500">
              İLETİŞİM KANALLARI
            </h2>
            <p className="text-xs leading-6 text-gray-400">
              Afyon Kocatepe Üniversitesi — AERO 26 İHA Takımı
            </p>

            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-gray-500">E-posta</div>
              <a
                href="mailto:aero26uav@gmail.com"
                className="font-semibold text-white hover:text-orange-500"
              >
                aero26uav@gmail.com
              </a>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-gray-500">Telefon</div>
              <a
                href="tel:+905458224790"
                className="font-semibold text-white hover:text-orange-500"
              >
                +90 545 822 4790
              </a>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-gray-500">Takım Kaptanı</div>
              <div className="font-semibold text-white">
                Kemal Atakan Dörtkardeş
              </div>
              <div className="mt-1 text-xs text-gray-400">
                kemalatakaneee@gmail.com • @kemal_atakan__
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="text-xs text-gray-500">Sosyal Medya</div>
              <div className="mt-1 flex flex-col gap-1 text-xs">
                <a
                  href="https://instagram.com/aero26uav"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  Instagram: @aero26uav
                </a>
                <a
                  href="https://linkedin.com/company/aero-26-uav-team"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  LinkedIn: aero-26-uav-team
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}