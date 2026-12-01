const adimlar = [
  {
    baslik: "Dinliyoruz",
    aciklama: "İşinizi yerinde görüp neye ihtiyacınız olduğunu birlikte konuşuyoruz.",
  },
  {
    baslik: "Teklif veriyoruz",
    aciklama: "Ne yapacağımızı, ne kadar süreceğini ve fiyatını yazılı olarak iletiyoruz.",
  },
  {
    baslik: "Kuruyoruz",
    aciklama: "İşi teslim ediyor, çalışanlarınıza nasıl kullanılacağını gösteriyoruz.",
  },
  {
    baslik: "Yanınızdayız",
    aciklama: "Teslimden sonra da bir sorun olduğunda tek telefonla bize ulaşabilirsiniz.",
  },
];

export default function Hakkimizda() {
  return (
    <section id="hakkimizda" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Biz kimiz</h2>
          <p className="mt-6 max-w-prose text-lg text-murekkep/70">
            TGC Bilişim, küçük ve orta ölçekli işletmeler teknolojiyle uğraşmak zorunda
            kalmasın diye kuruldu. Siz işinize bakın, bilgisayarlar, yazılımlar ve web
            siteniz bizde.
          </p>
          <p className="mt-4 max-w-prose text-lg text-murekkep/70">
            Büyük ajanslar gibi uzun toplantılar yapmıyoruz. Sorununuzu dinliyor, ne
            yapacağımızı açıkça söylüyor ve işi bitiriyoruz.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold">Nasıl çalışıyoruz</h3>
          <ol className="mt-6 space-y-6">
            {adimlar.map((adim, index) => (
              <li key={adim.baslik} className="flex gap-4">
                <span className="font-display text-2xl font-bold text-kobalt">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium">{adim.baslik}</p>
                  <p className="text-murekkep/70">{adim.aciklama}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}