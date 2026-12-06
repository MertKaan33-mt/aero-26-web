import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "AERO 26 İHA Takımı | 4+1 VTOL Otonom Arama-Kurtarma İHA",
  description:
    "Afyon Kocatepe Üniversitesi AERO 26 İHA Takımı — Afet ve arama-kurtarma görevlerine yönelik 4+1 VTOL otonom insansız hava aracı geliştirme projesi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-[#080F1C] text-white antialiased">
        <Navbar />
        <div className="pt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}