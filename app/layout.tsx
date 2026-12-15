import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "TGC Bilişim | Bulut Tabanlı İşletme Yazılımları",
  description:
    "TGC Bilişim, Cloudylog ile personel, vardiya ve stok yönetimini tek bir bulut panelde topluyor.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
    <body className="bg-white font-sans text-gray-900 antialiased">
    <Navbar />
    {children}
    <Footer />
    </body>
  </html>
  );
}