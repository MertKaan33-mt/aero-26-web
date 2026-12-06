import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080F1C] px-6 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <Link href="/" className="text-3xl font-black tracking-widest">
            AERO <span className="text-orange-500">26</span>
          </Link>
          <p className="mt-1 text-xs text-gray-500">
            Afyon Kocatepe Üniversitesi — 4+1 VTOL Otonom Arama-Kurtarma İHA Takımı
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <Link href="/projelerimiz" className="hover:text-orange-500">Projelerimiz</Link>
          <Link href="/hakkimizda" className="hover:text-orange-500">Hakkımızda</Link>
          <Link href="/surec" className="hover:text-orange-500">Yarışma & Süreç</Link>
          <Link href="/gelismeler" className="hover:text-orange-500">Gelişmeler</Link>
          <Link href="/katil" className="hover:text-orange-500">Bize Katıl</Link>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 AERO 26 İHA Takımı. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}