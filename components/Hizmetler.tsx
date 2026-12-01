import { hizmetler } from "@/lib/hizmetler";

export default function Hizmetler() {
  return (
    <section id="hizmetler" className="scroll-mt-20 border-t border-cizgi bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Neler yapıyoruz</h2>
        <p className="mt-4 max-w-prose text-lg text-murekkep/70">
          Üç alanda çalışıyoruz. Hepsinde aynı ekip, aynı telefon numarası.
        </p>

        <ul className="mt-12 divide-y divide-cizgi border-y border-cizgi">
          {hizmetler.map((hizmet) => (
            <li
              key={hizmet.baslik}
              className="grid gap-4 py-10 md:grid-cols-[1fr_2fr] md:gap-12"
            >
              <h3 className="font-display text-2xl font-bold">{hizmet.baslik}</h3>
              <p className="text-lg">{hizmet.aciklama}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}