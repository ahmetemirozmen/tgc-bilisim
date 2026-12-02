import type { Metadata } from "next";
import Link from "next/link";
import { hizmetler } from "@/lib/hizmetler";
import HizmetSatiri from "@/components/HizmetSatiri";

export const metadata: Metadata = {
  title: "Hizmetler",
  description: "TGC Bilişim'in sunduğu web tasarım, yazılım ve teknik destek hizmetleri.",
};

export default function HizmetlerSayfasi() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h1 className="font-display text-4xl font-bold md:text-5xl">Hizmetlerimiz</h1>
      <p className="mt-6 max-w-prose text-lg text-murekkep/70">
        İşletmenizin teknolojiyle ilgili ihtiyaçlarını tek bir ekipten karşılıyoruz.
        Aşağıda {hizmetler.length} hizmetimizi ve örnek işleri bulabilirsiniz.
      </p>

      <ul className="mt-12 divide-y divide-cizgi border-y border-cizgi">
        {hizmetler.map((hizmet) => (
          <HizmetSatiri key={hizmet.baslik} hizmet={hizmet} />
        ))}
      </ul>

      <div className="mt-12 rounded-xl bg-kobalt p-8 text-white md:p-10">
        <p className="font-display text-2xl font-bold">
          Hangisine ihtiyacınız olduğundan emin değil misiniz?
        </p>
        <p className="mt-3 max-w-prose text-white/80">
          Durumunuzu anlatın, birlikte karar verelim.
        </p>
        <Link
          href="/#iletisim"
          className="mt-6 inline-block rounded-md bg-white px-5 py-3 font-medium text-kobalt hover:bg-zemin"
        >
          Bize yazın
        </Link>
      </div>
    </main>
  );
}
