import Link from "next/link";
import DurumSatiri from "@/components/DurumSatiri";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
      <div>
        <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
          İşinizin teknolojisi, tek bir ekipte.
        </h1>
        <p className="mt-6 max-w-prose text-lg text-murekkep/70">
          TGC Bilişim web sitenizi kurar, işinize özel yazılım geliştirir ve
          bilgisayarlarınız aksadığında yanınıza gelir.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#iletisim"
            className="rounded-md bg-kobalt px-5 py-3 font-medium text-white hover:bg-kobalt-koyu"
          >
            Teklif isteyin
          </Link>
          <Link
            href="/#hizmetler"
            className="rounded-md border border-cizgi bg-white px-5 py-3 font-medium hover:border-kobalt hover:text-kobalt"
          >
            Hizmetleri inceleyin
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-cizgi bg-white p-6">
        <p className="text-sm font-medium text-murekkep/60">Bugün TGC Bilişim’de</p>
        <ul className="mt-2 divide-y divide-cizgi">
          <DurumSatiri
            baslik="Web tasarım"
            aciklama="Üç işletmenin sitesi yayına hazırlanıyor"
          />
          <DurumSatiri
            baslik="Yazılım geliştirme"
            aciklama="Stok takip programına yeni rapor ekranı ekleniyor"
          />
          <DurumSatiri
            baslik="Teknik destek"
            aciklama="Ortalama yanıt süresi 2 saat"
          />
        </ul>
      </div>
    </section>
  );
}