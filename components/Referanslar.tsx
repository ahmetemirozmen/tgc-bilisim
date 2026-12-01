import { referanslar } from "@/lib/referanslar";

function basHarfler(isim: string) {
  return isim
    .split(" ")
    .map((kelime) => kelime[0])
    .join("");
}

export default function Referanslar() {
  return (
    <section id="referanslar" className="scroll-mt-20 border-t border-cizgi bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-display text-3xl font-bold md:text-4xl">İşletmeler ne diyor</h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {referanslar.map((referans) => (
            <figure key={referans.isim} className="border-t-2 border-kobalt pt-6">
              <blockquote className="text-lg">“{referans.yorum}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex size-10 items-center justify-center rounded-full bg-zemin text-sm font-bold"
                  aria-hidden="true"
                >
                  {basHarfler(referans.isim)}
                </span>
                <span>
                  <span className="block font-medium">{referans.isim}</span>
                  <span className="block text-sm text-murekkep/60">{referans.isletme}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}