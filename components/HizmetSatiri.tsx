import type { Hizmet } from "@/lib/hizmetler";

type HizmetSatiriProps = {
  hizmet: Hizmet;
};

export default function HizmetSatiri({ hizmet }: HizmetSatiriProps) {
  return (
    <li className="grid gap-4 py-10 md:grid-cols-[1fr_2fr] md:gap-12">
      <h3 className="font-display text-2xl font-bold">{hizmet.baslik}</h3>
      <div>
        <p className="text-lg">{hizmet.aciklama}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {hizmet.ornekler.map((ornek) => (
            <li
              key={ornek}
              className="rounded-full border border-cizgi px-3 py-1 text-sm text-murekkep/70"
            >
              {ornek}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}