import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Cloudylog | Personel, Vardiya ve Stok Yönetimi",
  description:
    "Personel kayıtları, vardiya planlama ve stok takibini tek bir bulut panelde yönetin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-gray-950 font-sans text-white antialiased">{children}</body>
      <body className="bg-white font-sans text-gray-900 antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

