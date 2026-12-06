import Link from "next/link";

export default function HakkimizdaPage() {
  const birimler = [
    {
      birim: "TAKIM KAPTANI VE PROJE YÖNETİMİ",
      uyeler: ["Kemal Atakan Dörtkardeş"],
      sorumluluk:
        "Koordinasyon, iş takvimi, şartname uyumu, destek ve sponsorluk süreçleri, bütçe-tedarik ve alt sistem entegrasyonu.",
    },
    {
      birim: "MEKANİK VE AERODİNAMİK",
      uyeler: ["Merve Hazal Tekle", "Ayçıl Büşra Sarıgül"],
      sorumluluk:
        "SolidWorks tasarımı, aerodinamik, ağırlık merkezi ve yapısal hesaplar, prototip ve karbon üretimi, yük bırakma mekanizması.",
    },
    {
      birim: "OTOPİLOT VE UÇUŞ DİNAMİĞİ",
      uyeler: ["Mert Erol", "İbrahim Özçelik"],
      sorumluluk:
        "Pixhawk / ArduPlane QuadPlane yapılandırması, sensör kalibrasyonu, SITL simülasyonu ve yer istasyonu operasyonu.",
    },
    {
      birim: "ELEKTRONİK VE AVİYONİK",
      uyeler: ["Ahmet Can Azak"],
      sorumluluk:
        "Güç dağıtımı, kablolama, acil durum güç kesici, telemetri ve RC güvenliği ile EMI önlemleri.",
    },
    {
      birim: "YAZILIM VE YAPAY ZEKA",
      uyeler: [
        "Furkan Karadeniz",
        "Zehranur Gökçe",
        "Buse Aydın",
        "Ahmet Eren Okcu",
        "Yağmur Aktaş",
      ],
      sorumluluk:
        "Görüntü işleme (RGB 'X' tespiti, termal hedef tespiti), görev algoritması, ses ve gürültü bastırma ile simülasyon ortamları.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          AFYON KOCATEPE ÜNİVERSİTESİ • KURULUŞ: KASIM 2026
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          HAKKIMIZDA<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          AERO 26, Kasım 2026&apos;da Afyon Kocatepe Üniversitesi (AKÜ)
          öğrencileri tarafından kurulan bir İHA mühendislik takımıdır.
          Amacımız; afet ve deprem sonrasında pist gerektirmeden kalkabilen,
          geniş bir alanı tarayıp yerdeki afetzedeyi termal kamerayla tespit
          eden, yardım ulaştırabilen ve çift yönlü sesli iletişim kurabilen
          otonom 4+1 VTOL bir İHA geliştirmek ve bir sonraki TEKNOFEST İHA
          yarışması dönemine hazırlanmaktır.
        </p>

        {/* ALTYAPI & KURUMSAL DESTEK */}
        <div className="mt-12 grid gap-6 border border-white/10 bg-[#0B1424] p-8 md:grid-cols-2">
          <div className="border border-white/10 bg-[#080F1C] p-6">
            <span className="text-xs font-bold tracking-[0.2em] text-orange-500">
              KURUMSAL DESTEK
            </span>
            <h2 className="mt-2 text-xl font-black">
              AKÜ Havacılık ve RC Araç Topluluğu
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Resmî takım ve proje kayıt süreçleri AKÜ Havacılık ve RC Araç
              Topluluğu üzerinden yürütülmektedir.
            </p>
          </div>

          <div className="border border-white/10 bg-[#080F1C] p-6">
            <span className="text-xs font-bold tracking-[0.2em] text-orange-500">
              ATÖLYE ALTYAPISI
            </span>
            <h2 className="mt-2 text-xl font-black">
              AKÜ Milli Teknoloji Atölyesi
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              AKÜ Milli Teknoloji Atölyesi başvurumuz onaylanmıştır; üretim ve
              geliştirme süreçlerinde bu altyapıdan yararlanılmaktadır.
            </p>
          </div>
        </div>

        {/* BİRİMLER VE EKİP ÜYELERİ */}
        <h2 className="mt-20 text-3xl font-black md:text-4xl">
          EKİBİMİZ VE BİRİMLER<span className="text-orange-500">.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
          Takımımız mekanik ve aerodinamik, otopilot ve uçuş dinamiği,
          elektronik ve aviyonik ile yazılım ve yapay zeka birimlerinden
          oluşmaktadır.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {birimler.map((item) => (
            <div
              key={item.birim}
              className="flex flex-col justify-between border border-white/10 bg-[#0B1424] p-7"
            >
              <div>
                <h3 className="text-sm font-black tracking-wider text-orange-500">
                  {item.birim}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.uyeler.map((uye) => (
                    <span
                      key={uye}
                      className="border border-white/10 bg-[#080F1C] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {uye}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {item.sorumluluk}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* YASAL UYGUNLUK & GÜVENLİK */}
        <div className="mt-16 border border-white/10 bg-[#0B1424] p-8">
          <span className="text-xs font-bold tracking-[0.25em] text-orange-500">
            YASAL UYGUNLUK & GÜVENLİK
          </span>
          <h3 className="mt-2 text-2xl font-black">
            SHGM İHA-1 Sınıfı ve Güvenli Çalışma Standartları
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-400">
            Aracın tasarım kalkış ağırlığı ≈5,5 kg&apos;dır; SHGM İHA
            Talimatı&apos;ndaki sınıflandırmaya göre 4–25 kg aralığındaki İHA1
            sınıfına girer. Takım kaptanı SHGM İHA-1 Sportif/Amatör pilot
            lisansına sahiptir. Tüm uçuşlar izinli ve güvenli alanlarda,
            karbon fiber işleme ve LiPo batarya güvenlik kurallarına tam uyumla
            gerçekleştirilecektir.
          </p>
        </div>

        <div className="mt-12">
          <Link
            href="/katil"
            className="inline-block bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
          >
            EKİBE KATILMAK İÇİN BAŞVUR →
          </Link>
        </div>
      </div>
    </main>
  );
}