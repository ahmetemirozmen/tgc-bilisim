import Link from "next/link";
import { Check } from "lucide-react";

const features = [
  "Kurulum gerektirmez",
  "Telefondan erişim",
  "Veriler Türkiye'de",
  "KVKK uyumlu",
];

export default function Hero() {
  return (
    <section className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <p className="text-blue-400 font-medium mb-4">Bulut tabanlı işletme yazılımları</p>

        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">
          Personelinizi, vardiyalarınızı ve stoğunuzu tek yerden yönetin.
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl">
          TGC Bilişim olarak geliştirdiğimiz Cloudylog ile çalışan kayıtları, vardiya planları
          ve stok hareketleri tek bir panelde. Kurulum yok, tarayıcıdan ya da telefondan hemen
          kullanmaya başlayın.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/iletisim" className="bg-blue-600 px-6 py-3 rounded-lg font-medium text-center hover:bg-blue-700">
            Demo İsteyin
          </Link>
          <Link href="#cloudylog" className="border border-gray-600 px-6 py-3 rounded-lg font-medium text-center hover:bg-gray-800">
            Cloudylog&apos;u İnceleyin
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-wrap gap-x-10 gap-y-4">
          {features.map((feature) => (
            <p key={feature} className="flex items-center gap-2 text-gray-400">
              <Check size={18} className="text-blue-400" />
              {feature}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}