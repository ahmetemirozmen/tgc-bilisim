import IletisimFormu from "@/components/IletisimFormu";

export default function Iletisim() {
  return (
    <section id="iletisim" className="scroll-mt-20 border-t border-cizgi">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Bize yazın</h2>
          <p className="mt-6 max-w-prose text-lg text-murekkep/70">
            Neye ihtiyacınız olduğunu kısaca anlatın, bir iş günü içinde size dönelim.
            Acil bir durum varsa doğrudan arayın.
          </p>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-murekkep/60">Telefon</dt>
              <dd className="text-lg font-medium">0 (212) 000 00 00</dd>
            </div>
            <div>
              <dt className="text-sm text-murekkep/60">E-posta</dt>
              <dd className="text-lg font-medium">iletisim@ornek.com</dd>
            </div>
            <div>
              <dt className="text-sm text-murekkep/60">Çalışma saatleri</dt>
              <dd className="text-lg font-medium">Hafta içi 09.00–18.00</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-cizgi bg-white p-6 md:p-8">
          <IletisimFormu />
        </div>
      </div>
    </section>
  );
}