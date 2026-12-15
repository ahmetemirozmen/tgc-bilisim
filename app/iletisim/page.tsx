import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "İletişim | TGC Bilişim",
  description: "Cloudylog demo talebi ve sorularınız için bize ulaşın.",
};

export default function ContactPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-blue-600 font-medium">İletişim</p>
          <h1 className="text-4xl font-bold mt-2">Bize ulaşın</h1>
          <p className="mt-4 text-lg text-gray-600">
            Demo talebi, fiyat bilgisi ya da aklınıza takılan her şey için formu doldurun.
            Bir iş günü içinde size dönüş yapalım.
          </p>

          <div className="mt-10 space-y-4 text-gray-600">
            <p><span className="font-semibold text-gray-900">E-posta:</span> destek@ornek.com</p>
            <p><span className="font-semibold text-gray-900">Telefon:</span> 0 (000) 000 00 00</p>
            <p><span className="font-semibold text-gray-900">Çalışma saatleri:</span> Hafta içi 09.00 – 18.00</p>
          </div>
        </div>

        <div className="p-8 border border-gray-200 rounded-xl">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}