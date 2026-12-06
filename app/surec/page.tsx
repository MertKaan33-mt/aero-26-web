import Link from "next/link";

export default function SurecPage() {
  const asamalar = [
    {
      no: "1",
      baslik: "Tasarim ve XPS Prototip",
      tarih: "15.01.2027",
      kapsam:
        "SolidWorks tasarimi, agirlik ve CG hesabi, dusuk maliyetli XPS prototip (sponsor sunumu, yapi dogrulamasi), SITL simulasyonu.",
    },
    {
      no: "2",
      baslik: "Elektronik Tedarik ve Yer Testleri",
      tarih: "20.02.2027",
      kapsam:
        "Aviyonik temini, kablolama, guc dagitimi, itki testi, termal ve ses sistemi yer testleri.",
    },
    {
      no: "3",
      baslik: "Karbon Fiber Ucus Araci",
      tarih: "15.03.2027",
      kapsam:
        "Karbon test kuponlari, kanat, kiris ve govde uretimi, entegrasyon.",
    },
    {
      no: "4",
      baslik: "Ucus Testleri",
      tarih: "01.05.2027",
      kapsam:
        "Guvenlik halatli hover ve PID ayari, transition, otonom ucus.",
    },
    {
      no: "5",
      baslik: "Tam Gorev Provasi",
      tarih: "29.06.2027",
      kapsam:
        "Alan taramasi, yuk birakma, termal hedefte iletisim, rapor ve video hazirligi.",
    },
  ];

  const testMerdiveni = [
    "Parca tartimi ve CG olcumu",
    "Itki testi (itki test standi)",
    "Statik yuk testi (spar, kiris, baglanti bloklari)",
    "Karbon kupon egilme testi",
    "Bagli hover ve PID ayari",
    "Transition",
    "Otonom gorev (once SITL, sonra saha)",
    "Veri linki menzil testi",
    "Termal tespit yer testi",
    "Tam gorev provasi",
  ];

  const butceKalemleri = [
    {
      kalem: "Itki ve guc sistemi",
      tutar: "Yaklasik 1.192 USD",
      ayni: "Fircasiz motor, ESC, pervane, LiPo batarya",
    },
    {
      kalem: "Ucus kontrol ve aviyonik",
      tutar: "Yaklasik 508 USD",
      ayni: "Pixhawk, GPS, sensorler, servolar, RC sistemi",
    },
    {
      kalem: "Gorev sistemi (goruntu, termal, ses, link)",
      tutar: "Yaklasik 628 USD",
      ayni: "Raspberry Pi 5, termal kamera, kamera, Wi-Fi ekipmani",
    },
    {
      kalem: "Karbon yapi, yuk ve baglantilar",
      tutar: "Yaklasik 335 USD",
      ayni: "Karbon tup ve plaka, baglanti elemanlari",
    },
    {
      kalem: "Uretim hammaddesi ve sarf",
      tutar: "Yaklasik 688 USD",
      ayni: "Karbon kumas, epoksi, vakum torbalama malzemeleri, XPS",
    },
    {
      kalem: "Test ve yer ekipmani",
      tutar: "Yaklasik 573 USD",
      ayni: "Sarj aleti, verici, test standi, tasima kutusu",
    },
  ];

  const sponsorKarsiliklari = [
    "Sponsor logosunun arac govdesinde ve takim materyallerinde yer almasi (aerodinamige ve guvenlige zarar vermeyecek konum ve boyutta)",
    "Takim Instagram ve LinkedIn hesaplarinda sponsor tesekkuru ve duzenli paylasimlar",
    "Tanitim ve test videolarinda sponsor logosu ve tesekkur",
    "Proje raporu ve sunumlarinda sponsor adinin anilmasi (yarisma kurallarinin izin verdigi olcude)",
    "Universite icinde veya sponsor etkinliginde arac tanitimi ve demo",
    "Duzenli ilerleme raporu: harcama kalemleri, test sonuclari, fotograf ve videolar",
  ];

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          GELISTIRME PLANI VE TEST MERDIVENI
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          YARISMA VE SUREC<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          Yeni donem TEKNOFEST IHA yarismasi hazirlik surecimizi 5 asamali
          takvim ve 10 adimli test merdiveniyle yurutuyoruz. Takvim, yeni donem
          sartnamesindeki basvuru ve rapor tarihlerine gore netlestirilecektir.
        </p>

        <div className="mt-14 space-y-6">
          {asamalar.map((a) => (
            <div
              key={a.no}
              className="flex flex-col justify-between gap-4 border border-white/10 bg-[#0B1424] p-7 md:flex-row md:items-center"
            >
              <div className="max-w-3xl">
                <span className="text-xs font-bold tracking-[0.2em] text-orange-500">
                  ASAMA {a.no}
                </span>
                <h2 className="mt-1 text-xl font-black md:text-2xl">{a.baslik}</h2>
                <p className="mt-2 text-sm leading-7 text-gray-400">{a.kapsam}</p>
              </div>
              <div className="shrink-0 border border-orange-500/30 bg-[#080F1C] px-4 py-2 text-xs font-bold tracking-widest text-orange-400">
                HEDEF: {a.tarih}
              </div>
            </div>
          ))}
        </div>

        <section className="mt-20 border border-white/10 bg-[#0B1424] p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            DOGRULAMA SIRASI
          </p>
          <h2 className="mt-3 text-3xl font-black">
            TEST MERDIVENI<span className="text-orange-500">.</span>
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {testMerdiveni.map((adim, i) => (
              <div
                key={adim}
                className="border border-white/10 bg-[#080F1C] p-4 text-xs leading-6 text-gray-300"
              >
                <span className="block font-black text-orange-500">
                  0{i + 1} / {i + 1 === 10 ? "10" : `0${i + 1}`}
                </span>
                <span className="mt-1 block">{adim}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            BUTCE, SPONSORLUK IHTIYACI VE KARSILIKLAR
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            BUTCE VE SPONSORLUK<span className="text-orange-500">.</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
            Toplam tahmini ihtiyac yaklasik 3.924 USD&apos;dir (guncel kurla TL
            karsiligi: 50,8999 TL / 199.731,21 TL). Sponsorlar bir kalemin
            tamamini ya da bir kismini nakdi veya ayni olarak destekleyebilir.
          </p>

          <div className="mt-8 overflow-x-auto border border-white/10 bg-[#0B1424]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#080F1C] text-xs font-bold uppercase tracking-wider text-orange-500">
                  <th className="px-6 py-4">Kalem</th>
                  <th className="px-6 py-4">Tahmini Tutar</th>
                  <th className="px-6 py-4">Ayni Destek Karsiliklari</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {butceKalemleri.map((b) => (
                  <tr key={b.kalem} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-semibold text-white">{b.kalem}</td>
                    <td className="px-6 py-4 font-bold text-orange-400">{b.tutar}</td>
                    <td className="px-6 py-4 text-gray-300">{b.ayni}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 border border-white/10 bg-[#0B1424] p-8">
            <h3 className="text-xl font-black text-orange-500">
              SPONSORA SUNULAN KARSILIKLAR
            </h3>
            <p className="mt-2 text-xs text-gray-400">
              Kapsam ve tutarlar gorusmede netlesir.
            </p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {sponsorKarsiliklari.map((madde, idx) => (
                <li
                  key={idx}
                  className="border border-white/5 bg-[#080F1C] p-4 text-sm leading-6 text-gray-300"
                >
                  <span className="mr-2 font-bold text-orange-500">-</span>
                  {madde}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-14">
          <Link
            href="/katil"
            className="inline-block bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
          >
            ILETISIME GEC / BASVUR
          </Link>
        </div>
      </div>
    </main>
  );
}