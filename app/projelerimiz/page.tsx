"use client";

import { useState } from "react";
import Link from "next/link";

interface AltSistemDetay {
  id: string;
  sekmeBasligi: string;
  etiket: string;
  baslik: string;
  ozet: string;
  kutular: { etiket: string; deger: string }[];
}

export default function ProjelerimizPage() {
  const [aktifSistemId, setAktifSistemId] = useState("01");

  const teknikOlculer = [
    { parametre: "Mimari", deger: "Cift kuyruk kirisli (twin-boom) 4+1 VTOL sabit kanat" },
    { parametre: "Yapi", deger: "Karbon fiber iskelet (tup, plaka) + kopuk cekirdek, karbon kaplama" },
    { parametre: "Kanat Acikligi / Veter", deger: "1550 mm / 250 mm (dikdortgen kanat, NACA 2412 profili)" },
    { parametre: "Kanat Alani", deger: "Yaklasik 38,8 dm2" },
    { parametre: "Kuyruk Kirisleri", deger: "Karbon tup 16x14 mm, 1100 mm; kirisler arasi 730 mm" },
    { parametre: "Dikey Motorlar", deger: "4 adet, 15 inc pervane" },
    { parametre: "Tasarim Kalkis Agirligi (MTOW)", deger: "Yaklasik 5,5 kg (parca tartimlariyla dogrulanacak)" },
    { parametre: "Agirlik Merkezi", deger: "Hedef: kanat ortalama aerodinamik veterinin %27,5'i" },
    { parametre: "Kanat Yuku / Stall Hizi", deger: "Yaklasik 141 g/dm2 / yaklasik 52 km/h (tahmin; ucus testinde dogrulanacak)" },
    { parametre: "Gorev Suresi", deger: "Hedef: sartname siniri 15 dk icinde; tasarim tahmini yaklasik 7,6-8 dk" },
    { parametre: "Enerji", deger: "Gorev icin 65 Wh; batarya 6S 6000 mAh (yaklasik 107 Wh kullanilabilir)" },
  ];

  const gorevAdimlari = [
    "Otonom sistem kontrolu, dikey kalkis ve guvenli irtifada sabit kanat moduna gecis (transition).",
    "150x200 m gorev alaninin paralel seritlerle (cim bicme deseni) otonom taranmasi; RGB kamera yerdeki X isaretini, termal kamera insan isi kaynagini eszamanli arar.",
    "Tespit edilen hedeflerin GPS koordinatlari hesaplanir ve onceliklendirilir: X = erzak hedefi, termal hedef = iletisim hedefi.",
    "X hedefine otonom yaklasma ve faydali yukun (erzak paketi) birakilmasi.",
    "Termal hedefe ucus, VTOL moduna gecis ve 5-10 m irtifada havada sabit kalma.",
    "Yer kontrol istasyonuyla canli goruntu ve cift yonlu sesli iletisim (pervane gurultusu akustik pod ve yazilimsal gurultu bastirma ile azaltilir; iletisim sabit sureyle sinirlidir).",
    "Otonom donus (RTL), inis ve tum kayitlarin saklanmasi.",
  ];

  const altSistemler: AltSistemDetay[] = [
    {
      id: "01",
      sekmeBasligi: "01 • 4+1 Tahrik & VTOL",
      etiket: "ALT SISTEM 01 • TAHRIK",
      baslik: "4 DIKEY MOTOR + 1 ITICI SISTEM",
      ozet: "Dikey kalkis, hover ve guvenli gecis (transition) icin 4 adet SunnySky X4108S 480KV motor ile 15x5.5 pervane; ileri sabit kanat seyri icin 6S uyumlu itici motor ve 60A ESC birlikte calisir.",
      kutular: [
        { etiket: "DIKEY TAHRIK", deger: "4x X4108S 480KV" },
        { etiket: "PERVANE", deger: "15x5.5 Kompozit" },
        { etiket: "ILERI SEYIR", deger: "6S + 60A ESC" },
        { etiket: "GECIS MODU", deger: "QuadPlane VTOL" },
      ],
    },
    {
      id: "02",
      sekmeBasligi: "02 • Pixhawk & Gorev PC",
      etiket: "ALT SISTEM 02 • AVIYONIK",
      baslik: "PIXHAWK 6C & RASPBERRY PI 5",
      ozet: "Ucus kontrolu ve otonom rota yonetimi Holybro Pixhawk 6C (ArduPlane QuadPlane) uzerinden yururken, goruntu isleme ve gorev mantigi Raspberry Pi 5 (8 GB) ile desteklenir.",
      kutular: [
        { etiket: "UCUS KONTROL", deger: "Pixhawk 6C" },
        { etiket: "GOREV BILGISAYARI", deger: "Raspberry Pi 5" },
        { etiket: "NAVIGASYON", deger: "M9N/M10 + Pitot" },
        { etiket: "MESAFE OLCER", deger: "TF-Luna LiDAR" },
      ],
    },
    {
      id: "03",
      sekmeBasligi: "03 • Kamera & Iletisim",
      etiket: "ALT SISTEM 03 • ALGILAMA",
      baslik: "RGB + TERMAL & AKUSTIK POD",
      ozet: "Pi Camera Module 3 Wide yerdeki X isaretini, FLIR Lepton 3.5 termal kamera isi kaynaklarini tarar. Akustik pod ve MEMS mikrofon hattı ile yer istasyonu sesli iletisimi kurulur.",
      kutular: [
        { etiket: "RGB SENSOR", deger: "Pi Cam 3 Wide" },
        { etiket: "TERMAL KAMERA", deger: "FLIR Lepton 3.5" },
        { etiket: "SES HATTI", deger: "MEMS + Akustik Pod" },
        { etiket: "VERI LINKI", deger: "ELRS + 5 GHz" },
      ],
    },
    {
      id: "04",
      sekmeBasligi: "04 • Kompozit & Govde",
      etiket: "ALT SISTEM 04 • YAPI",
      baslik: "KARBON TUP & XPS VAKUM YAPI",
      ozet: "1550 mm kanat acikligina sahip cift kuyruk kirisli mimari; 18x16 mm ve 16x14 mm karbon tupler, karbon plaka perdeler ve XPS kopuk uzeri vakum torbalama karbon kaplama ile sekillendirilir.",
      kutular: [
        { etiket: "KANAT PROFILI", deger: "NACA 2412" },
        { etiket: "ANA SPAR", deger: "18x16 mm Karbon" },
        { etiket: "KUYRUK KIRISI", deger: "16x14 mm x2" },
        { etiket: "URETIM USULU", deger: "Vakum Torbalama" },
      ],
    },
    {
      id: "05",
      sekmeBasligi: "05 • Guc & Emniyet",
      etiket: "ALT SISTEM 05 • ENERJI",
      baslik: "6S 6000 MAH LIPO & KILL SWITCH",
      ozet: "6S 22,2V 6000 mAh 45C batarya enerjisi PM07 guc dagitim karti, UBEC hatlari ve acil durum guc kesici (kill switch) uzerinden guvenli sekilde dagitilir.",
      kutular: [
        { etiket: "BATARYA", deger: "6S 6000 mAh LiPo" },
        { etiket: "DAGITIM", deger: "PM07 + UBEC" },
        { etiket: "GUVENLIK", deger: "Kill Switch" },
        { etiket: "KONNEKTOR", deger: "XT90-S Anti-Spark" },
      ],
    },
  ];

  const seciliMalzemeler = [
    { bilesen: "VTOL Kaldirma Motorlari", aciklama: "SunnySky X4108S 480KV" },
    { bilesen: "Kaldirma ESC ve Pervaneler", aciklama: "Hobbywing Skywalker 50A V2 • 15x5.5 Kompozit" },
    { bilesen: "Ileri Ucus Itici Sistemi", aciklama: "6S Uyumlu Motor + 60A ESC + 12x6 Pervane" },
    { bilesen: "Ana Ucus Bataryasi", aciklama: "6S 22,2V 6000 mAh 45C LiPo" },
    { bilesen: "Ucus Kontrol Karti", aciklama: "Holybro Pixhawk 6C (ArduPlane QuadPlane)" },
    { bilesen: "Gorev Bilgisayari", aciklama: "Raspberry Pi 5 (8 GB)" },
    { bilesen: "RGB ve Termal Goruntuleme", aciklama: "Pi Camera Module 3 Wide • FLIR Lepton 3.5" },
    { bilesen: "Konum, Hiz ve Mesafe Sensorleri", aciklama: "M9N/M10 GPS/Pusula • MS4525DO Pitot • TF-Luna" },
    { bilesen: "Haberlesme ve Akustik Birim", aciklama: "ELRS 868 MHz • AES Telemetri • Akustik Pod" },
    { bilesen: "Karbon Tup ve Vakum Kompozit Yapisi", aciklama: "Karbon Tupler • XPS Cekirdek + Karbon Kumas" },
  ];

  const aktifSistem =
    altSistemler.find((s) => s.id === aktifSistemId) ?? altSistemler[0];

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          4+1 VTOL OTONOM ARAMA-KURTARMA IHA&apos;SI
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          PROJELERIMIZ<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          Afet ve deprem sonrasinda yollarin kapandigi ve pist bulunamadigi
          kosullarda gorev yapabilecek; dikey kalkip inen (4 dikey motor) ve
          ileri ucusta sabit kanat verimliligiyle seyreden (1 itici motor)
          cift kuyruk kirisli 4+1 VTOL hava aracimizi tasarliyoruz.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="border border-white/10 bg-[#0B1424] p-7">
            <span className="text-xs font-bold tracking-widest text-gray-400">
              MULTIKOPTER
            </span>
            <h2 className="mt-3 text-xl font-black">Dikey Kalkis, Sinirli Menzil</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Dikey kalkar ve havada sabit durur ancak enerjiyi hizla tuketir;
              menzili ve ileri hizi sinirlidir.
            </p>
          </div>

          <div className="border border-white/10 bg-[#0B1424] p-7">
            <span className="text-xs font-bold tracking-widest text-gray-400">
              SABIT KANAT
            </span>
            <h2 className="mt-3 text-xl font-black">Yuksek Verim, Pist Sarti</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Az enerjiyle uzaga gider ve verimli ucar, fakat kalkis ve inis icin
              uygun pist gerektirir.
            </p>
          </div>

          <div className="border border-orange-500/40 bg-[#0B1424] p-7">
            <span className="text-xs font-bold tracking-widest text-orange-500">
              AERO 26 COZUMU
            </span>
            <h2 className="mt-3 text-xl font-black">4+1 VTOL Hibrit Mimari</h2>
            <p className="mt-3 text-sm leading-7 text-gray-300">
              4 dikey motor kalkis, inis ve hover saglar; 1 itici motor ileri iter
              ve kanat kaldirmayi ustlenir. Ileri ucusta dikey motorlar durur.
            </p>
          </div>
        </div>

        <section className="mt-20 border border-white/10 bg-[#0B1424] p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            SISTEM MIMARISI VE ALT BIRIMLER
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            ALT SISTEMLER<span className="text-orange-500">.</span>
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              {altSistemler.map((sistem) => {
                const aktif = sistem.id === aktifSistem.id;
                return (
                  <button
                    key={sistem.id}
                    type="button"
                    onClick={() => setAktifSistemId(sistem.id)}
                    className={`border px-4 py-3.5 text-left text-sm font-bold transition ${
                      aktif
                        ? "border-orange-500 bg-orange-500/15 text-orange-400"
                        : "border-white/10 bg-[#080F1C] text-gray-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {sistem.sekmeBasligi}
                  </button>
                );
              })}
            </div>

            <div className="border border-white/10 bg-[#080F1C] p-6 md:p-8 lg:col-span-8">
              <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
                {aktifSistem.etiket}
              </p>
              <h3 className="mt-2 text-2xl font-black md:text-3xl">
                {aktifSistem.baslik}
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-300">
                {aktifSistem.ozet}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {aktifSistem.kutular.map((kutu) => (
                  <div
                    key={kutu.etiket}
                    className="border border-white/10 bg-[#0B1424] p-4"
                  >
                    <p className="text-[11px] font-bold tracking-widest text-orange-500">
                      {kutu.etiket}
                    </p>
                    <p className="mt-1.5 text-base font-extrabold text-white">
                      {kutu.deger}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 border border-white/10 bg-[#0B1424] p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            TEKNOFEST IHA SERBEST GOREV KURGUSU
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            GOREV SENARYOSU<span className="text-orange-500">.</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
            Senaryo, TEKNOFEST IHA Yarismalari serbest gorev kategorisinin
            kurallarina gore kurgulanmistir (2026 sartnamesi: ucus alani
            200x300 m, ucus suresi en fazla 15 dk). Yeni donem sartnamesi
            yayimlandiginda senaryo guncellenecektir.
          </p>

          <ol className="mt-8 space-y-4">
            {gorevAdimlari.map((adim, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 border border-white/5 bg-[#080F1C] p-4 text-sm leading-7 text-gray-300"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-orange-500 text-xs font-black text-black">
                  {idx + 1}
                </span>
                <span>{adim}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            4.1 ANA OLCULER VE TASARIM DEGERLERI
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            TEKNIK TASARIM<span className="text-orange-500">.</span>
          </h2>

          <div className="mt-8 overflow-x-auto border border-white/10 bg-[#0B1424]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#080F1C] text-xs font-bold uppercase tracking-wider text-orange-500">
                  <th className="px-6 py-4">Parametre</th>
                  <th className="px-6 py-4">Deger</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {teknikOlculer.map((row) => (
                  <tr key={row.parametre} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-semibold text-white">
                      {row.parametre}
                    </td>
                    <td className="px-6 py-4 text-gray-300">{row.deger}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border border-white/10 bg-[#0B1424] p-7">
              <h3 className="text-base font-black text-orange-500">
                KARBON FIBER YAPI
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Kanat ana spari 18x16 mm karbon tup, kuyruk kirisleri 16x14 mm
                karbon tup ve govde perdeleri karbon plakadir. Kanat ve kuyruk
                yuzeyleri XPS kopuk cekirdek uzerine tek kat karbon kumasla vakum
                torbalama yontemiyle uretilir; nakliye icin sokulup takilabilir.
              </p>
            </div>

            <div className="border border-white/10 bg-[#0B1424] p-7">
              <h3 className="text-base font-black text-orange-500">
                AVIYONIK VE GOREV SISTEMI
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Holybro Pixhawk 6C (ArduPlane QuadPlane) ve Raspberry Pi 5 gorev
                bilgisayari; Pi Camera Module 3 Wide + FLIR Lepton 3.5 (160x120),
                GPS/pusula, hava hizi sensoru, TF-Luna lazer mesafe olcer, 2x MEMS
                mikrofon/akustik pod ve sifreli RC / AES telemetri / 5 GHz link.
              </p>
            </div>

            <div className="border border-white/10 bg-[#0B1424] p-7">
              <h3 className="text-base font-black text-orange-500">
                GUVENLIK TASARIMI
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Tum gucu kesen acil durum guc kesici (kill switch), anti-spark
                batarya konnektoru, sinyal kaybinda fail-safe, guvenlik halatli
                (tether) hover testleri ile LiPo guvenlik cantasi ve sarj
                prosedurleri.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            TEMEL DONANIM KALEMLERI
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            MALZEME LISTESI<span className="text-orange-500">.</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
            Platformun ana alt sistemlerinde yer alan secili donanim ve yapi
            parcalari asagida listelenmistir.
          </p>

          <div className="mt-8 overflow-x-auto border border-white/10 bg-[#0B1424]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#080F1C] text-xs font-bold uppercase tracking-wider text-orange-500">
                  <th className="px-6 py-4">Malzeme</th>
                  <th className="px-6 py-4">Detay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {seciliMalzemeler.map((item) => (
                  <tr key={item.bilesen} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-semibold text-white">
                      {item.bilesen}
                    </td>
                    <td className="px-6 py-4 text-gray-300">{item.aciklama}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-16 border border-orange-500/30 bg-orange-500/10 p-8 text-center">
          <h3 className="text-2xl font-black">
            2027 gelistirme planimizi ve ekibimize katilim detaylarini incele.
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/surec"
              className="bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
            >
              YARISMA VE SUREC
            </Link>
            <Link
              href="/katil"
              className="border border-white/25 px-8 py-4 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
            >
              EKIBE BASVUR
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}