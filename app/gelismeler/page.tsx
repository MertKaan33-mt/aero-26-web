import Link from "next/link";

export default function GelismelerPage() {
  const notlar = [
    {
      tarih: "KASIM 2026",
      etiket: "KURULUŞ",
      baslik: "AERO 26 İHA Takımı Afyon Kocatepe Üniversitesi'nde Kuruldu",
      ozet:
        "Afet ve deprem sonrasında pist gerektirmeden kalkabilen, 150×200 m alanı tarayıp termal kamerayla afetzede tespit eden ve çift yönlü sesli iletişim kurabilen 4+1 VTOL İHA projemizle yola çıktık.",
    },
    {
      tari: "ARALIK 2026",
      etiket: "ALTYAPI & TASARIM",
      baslik: "AKÜ Milli Teknoloji Atölyesi Onayı ve Tasarım Süreci",
      ozet:
        "AKÜ Havacılık ve RC Araç Topluluğu üzerinden resmî süreçlerimizi yürütüyor; AKÜ Milli Teknoloji Atölyesi altyapısıyla 1,55 m kanat açıklıklı 4+1 VTOL platformumuzun tasarım çalışmalarına devam ediyoruz.",
    },
    {
      tari: "2027 DÖNEMİ",
      etiket: "KADRO & YARIŞMA",
      baslik: "TEKNOFEST İHA Hazırlıkları ve Ekip Başvuruları",
      ozet:
        "Mekanik ve aerodinamik, otopilot ve uçuş dinamiği, elektronik ve aviyonik ile yazılım ve yapay zeka birimlerimizle 2027 hedeflerimize adım adım ilerliyoruz.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          GÜNCEL DURUM & NOTLAR
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          GELİŞMELER<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          AERO 26 İHA Takımı olarak kuruluş sürecindeki adımlarımızı, teknik
          çalışmalarımızı ve yeni dönem duyurularımızı bu bölümde paylaşıyoruz.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {notlar.map((not, index) => (
            <article
              key={index}
              className="flex flex-col justify-between border border-white/10 bg-[#0B1424] p-8"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold tracking-widest">
                  <span className="text-orange-500">{not.etiket}</span>
                  <span className="text-gray-500">{not.tarih}</span>
                </div>
                <h2 className="mt-5 text-xl font-black leading-snug">
                  {not.baslik}
                </h2>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {not.ozet}
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-4 text-xs text-gray-500">
                AERO 26 İHA Takımı Kaydı
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <Link
            href="/katil"
            className="inline-block bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
          >
            BİZE KATIL →
          </Link>
        </div>
      </div>
    </main>
  );
}