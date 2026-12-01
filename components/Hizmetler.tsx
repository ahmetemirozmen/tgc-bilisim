import { hizmetler } from "@/lib/hizmetler";
import HizmetSatiri from "@/components/HizmetSatiri";

export default function Hizmetler() {
  return (
    <section id="hizmetler" className="scroll-mt-20 border-t border-cizgi bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Neler yapıyoruz</h2>
        <p className="mt-4 max-w-prose text-lg text-murekkep/70">
          {hizmetler.length} alanda çalışıyoruz. Hepsinde aynı ekip, aynı telefon numarası.
        </p>

        <ul className="mt-12 divide-y divide-cizgi border-y border-cizgi">
          {hizmetler.map((hizmet) => (
            <HizmetSatiri key={hizmet.baslik} hizmet={hizmet} />
          ))}
        </ul>
      </div>
    </section>
  );
}