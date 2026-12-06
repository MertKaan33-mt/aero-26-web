"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function SponsorlarimizPage() {
  const [form, setForm] = useState({
    kurumAdi: "",
    yetkiliAdSoyad: "",
    eposta: "",
    telefon: "",
    destekTuru: "Maddi Sponsorluk",
    mesaj: "",
  });
  const [gonderildi, setGonderildi] = useState(false);

  // Sponsor olan kurum/kisilerin isimlerini buraya ekleyebilirsin
  const sponsorListesi = [
    {
      isim: "AERO 26 Teknik Destek Partneri",
      kategori: "Ana Destekci",
      aciklama: "Kompozit ve aviyonik gelistirme sureclerine destek.",
    },
    {
      isim: "Tarsus & Cevre Sanayi Is Birlikleri",
      kategori: "Uretim Destekcisi",
      aciklama: "Atolye, test ve parca tedarik is birligi.",
    },
    {
      isim: "Akademik & Laboratuvar Danismanligi",
      kategori: "Teknik Partner",
      aciklama: "Aerodinamik analiz ve ucus test rehberligi.",
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setGonderildi(true);
  };

  return (
    <main className="min-h-screen bg-[#080F1C] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-500">
          DESTEKCILERIMIZ VE IS BIRLIKLERI
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          SPONSORLARIMIZ<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          4+1 VTOL arama-kurtarma IHA projemizin gelistirme, uretim ve test
          adimlarinda yanimizda yer alan sponsorlarimiz ve destek basvuru
          formumuz.
        </p>

        {/* Sponsor Olanlar */}
        <section className="mt-14">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            PROJEMIZE DESTEK VERENLER
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            SPONSOR OLANLAR<span className="text-orange-500">.</span>
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {sponsorListesi.map((sponsor) => (
              <div
                key={sponsor.isim}
                className="border border-white/10 bg-[#0B1424] p-7"
              >
                <span className="text-xs font-bold tracking-widest text-orange-500">
                  {sponsor.kategori}
                </span>
                <h3 className="mt-3 text-xl font-black text-white">
                  {sponsor.isim}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {sponsor.aciklama}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Alt Kismina: Sponsor Olmak Isteyenlerin Basvuru Formu */}
        <section className="mt-20 border border-white/10 bg-[#0B1424] p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.25em] text-orange-500">
            BIZE KATKIN SUNUN
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            SPONSOR BASVURU FORMU<span className="text-orange-500">.</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
            Takimimiza sponsor olmak isteyen kurum, marka veya bireyler
            asagidaki formu doldurarak basvuru iletebilir.
          </p>

          {gonderildi ? (
            <div className="mt-8 border border-orange-500/40 bg-orange-500/10 p-6">
              <h3 className="text-lg font-black text-orange-400">
                Sponsorluk basvurunuz alindi.
              </h3>
              <p className="mt-2 text-sm text-gray-300">
                Desteginiz icin tesekkur ederiz. En kisa surede geri donus
                yapacagiz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGonderildi(false);
                  setForm({
                    kurumAdi: "",
                    yetkiliAdSoyad: "",
                    eposta: "",
                    telefon: "",
                    destekTuru: "Maddi Sponsorluk",
                    mesaj: "",
                  });
                }}
                className="mt-4 border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
              >
                YENI BASVURU
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                    Kurum / Marka / Sponsor Adi
                  </label>
                  <input
                    type="text"
                    required
                    value={form.kurumAdi}
                    onChange={(e) =>
                      setForm({ ...form, kurumAdi: e.target.value })
                    }
                    placeholder="Sponsor Adi"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                    Yetkili Ad Soyad
                  </label>
                  <input
                    type="text"
                    required
                    value={form.yetkiliAdSoyad}
                    onChange={(e) =>
                      setForm({ ...form, yetkiliAdSoyad: e.target.value })
                    }
                    placeholder="Ad Soyad"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                    E-posta Adresi
                  </label>
                  <input
                    type="email"
                    required
                    value={form.eposta}
                    onChange={(e) => setForm({ ...form, eposta: e.target.value })}
                    placeholder="iletisim@kurum.com"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                    Telefon Numarasi
                  </label>
                  <input
                    type="tel"
                    value={form.telefon}
                    onChange={(e) => setForm({ ...form, telefon: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                  Destek Turu
                </label>
                <select
                  value={form.destekTuru}
                  onChange={(e) =>
                    setForm({ ...form, destekTuru: e.target.value })
                  }
                  className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                >
                  <option value="Maddi Sponsorluk">Maddi Sponsorluk</option>
                  <option value="Malzeme / Donanim / Kompozit">
                    Malzeme / Donanim / Kompozit
                  </option>
                  <option value="Uretim / Atolye / Test Destegi">
                    Uretim / Atolye / Test Destegi
                  </option>
                  <option value="Diger Is Birligi">Diger Is Birligi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                  Mesaj / Detay
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.mesaj}
                  onChange={(e) => setForm({ ...form, mesaj: e.target.value })}
                  placeholder="Sponsorluk detaylarini veya iletisim notunuzu yazabilirsiniz..."
                  className="mt-2 w-full border border-white/15 bg-[#080F1C] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
              >
                SPONSORLUK BASVURUSU GONDER
              </button>
            </form>
          )}
        </section>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/projelerimiz"
            className="border border-white/25 px-6 py-3 text-xs font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
          >
            PROJELERIMIZE DON
          </Link>
          <Link
            href="/katil"
            className="border border-white/25 px-6 py-3 text-xs font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
          >
            EKIBE BASVUR
          </Link>
        </div>
      </div>
    </main>
  );
}