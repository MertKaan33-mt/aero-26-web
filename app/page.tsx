import Link from "next/link";

export default function Home() {
  const ozetVeriler = [
    { etiket: "MİMARİ", deger: "4+1 VTOL", alt: "Çift kuyruk kirişli sabit kanat" },
    { etiket: "KANAT AÇIKLIĞI", deger: "1,55 m", alt: "NACA 2412 profil • ≈38,8 dm²" },
    { etiket: "TAHMİNİ AĞIRLIK", deger: "≈5,5 kg", alt: "Tasarım kalkış ağırlığı (MTOW)" },
    { etiket: "GÜNCEL DURUM", deger: "TASARIM", alt: "AKÜ • Kuruluş: Kasım 2026" },
  ];

  return (
    <main className="min-h-screen bg-[#080F1C] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden px-6 py-12">
        <div className="absolute right-[-100px] top-10 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[130px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 border border-orange-500/30 bg-orange-500/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-xs font-bold tracking-[0.22em] text-orange-400">
                AFYON KOCATEPE ÜNİVERSİTESİ • EST. 2026
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              AFET ANINDA
              <br />
              <span className="text-orange-500">OTONOM VTOL</span>
              <br />
              ARAMA-KURTARMA.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              AERO 26 İHA Takımı olarak afet ve deprem sonrasında pist gerektirmeden
              kalkabilen, 150×200 m alanı tarayıp termal kamerayla afetzede tespit
              eden, yardım yükü bırakabilen ve çift yönlü sesli iletişim kurabilen
              4+1 VTOL bir insansız hava aracı geliştiriyoruz.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/projelerimiz"
                className="bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-orange-400"
              >
                PROJELERİMİZİ İNCELE →
              </Link>

              <Link
                href="/hakkimizda"
                className="border border-white/20 px-8 py-4 text-sm font-bold transition hover:border-orange-500 hover:text-orange-500"
              >
                EKİBİ TANI
              </Link>
            </div>
          </div>

          {/* SAĞ TARAF: AERO 26 SİSTEM VİTRİNİ */}
          <div className="relative flex h-[400px] items-center justify-center sm:h-[500px]">
            <div className="absolute h-[320px] w-[320px] rounded-full border border-orange-500/20 sm:h-[430px] sm:w-[430px]" />
            <div className="absolute h-[240px] w-[240px] rounded-full border border-blue-500/20 sm:h-[330px] sm:w-[330px]" />
            <div className="absolute h-[180px] w-[180px] rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative text-center">
              <div className="text-6xl font-black tracking-widest text-white/15 sm:text-8xl">
                AERO 26
              </div>
              <div className="mt-3 text-sm font-bold tracking-[0.4em] text-orange-500">
                4+1 VTOL UAV TEAM
              </div>
              <div className="mt-2 text-xs tracking-[0.25em] text-gray-400">
                SEARCH & RESCUE • AUTONOMOUS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEMEL VERİLER ŞERİDİ */}
      <section className="border-y border-white/10 bg-[#0B1424] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ozetVeriler.map((item) => (
            <div
              key={item.etiket}
              className="border border-white/10 bg-[#080F1C] p-6"
            >
              <div className="text-xs font-bold tracking-[0.2em] text-orange-500">
                {item.etiket}
              </div>
              <div className="mt-2 text-3xl font-black text-white">
                {item.deger}
              </div>
              <div className="mt-1 text-xs text-gray-400">{item.alt}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HIZLI YÖNLENDİRME KARTLARI */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold tracking-[0.3em] text-orange-500">
            KEŞFET
          </p>
          <h2 className="mb-12 text-3xl font-black md:text-5xl">
            PROJE VE EKİP DETAYLARI<span className="text-orange-500">.</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/projelerimiz"
              className="group border border-white/10 bg-[#0B1424] p-8 transition hover:-translate-y-1 hover:border-orange-500"
            >
              <span className="text-xs font-bold tracking-widest text-orange-500">
                01 / TEKNİK MİMARİ & BOM
              </span>
              <h3 className="mt-4 text-xl font-black">4+1 VTOL İHA PROJESİ</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Görev senaryosu, aerodinamik ölçüler, aviyonik donanım ve malzeme
                listesi detayları.
              </p>
              <span className="mt-6 inline-block text-xs font-bold text-orange-500 transition group-hover:translate-x-1">
                PROJELERİ GÖR →
              </span>
            </Link>

            <Link
              href="/surec"
              className="group border border-white/10 bg-[#0B1424] p-8 transition hover:-translate-y-1 hover:border-orange-500"
            >
              <span className="text-xs font-bold tracking-widest text-orange-500">
                02 / 2027 TAKVİMİ & BÜTÇE
              </span>
              <h3 className="mt-4 text-xl font-black">YARIŞMA & SÜREÇ</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Tasarım ve XPS prototipten tam görev provasına uzanan 5 aşamalı plan
                ve sponsorluk yapısı.
              </p>
              <span className="mt-6 inline-block text-xs font-bold text-orange-500 transition group-hover:translate-x-1">
                SÜRECİ İNCELE →
              </span>
            </Link>

            <Link
              href="/katil"
              className="group border border-white/10 bg-[#0B1424] p-8 transition hover:-translate-y-1 hover:border-orange-500"
            >
              <span className="text-xs font-bold tracking-widest text-orange-500">
                03 / KADRO & İLETİŞİM
              </span>
              <h3 className="mt-4 text-xl font-black">AERO 26&apos;YA KATIL</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Ekibimize katılmak için başvuru formunu doldur veya doğrudan iletişim
                kanallarımızdan ulaş.
              </p>
              <span className="mt-6 inline-block text-xs font-bold text-orange-500 transition group-hover:translate-x-1">
                BAŞVURU YAP →
              </span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}