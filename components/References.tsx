const references = [
  {
    sector: "Perakende",
    title: "Mağaza zinciri",
    description: "12 mağazanın vardiya planları ve stok sayımları Cloudylog'a taşındı. Mağaza müdürleri haftalık planı artık telefondan hazırlıyor.",
  },
  {
    sector: "Üretim",
    title: "Tekstil atölyesi",
    description: "Üç vardiyalı üretim düzeninde mesai takibi ve hammadde stoğu tek panelde birleşti.",
  },
  {
    sector: "Yiyecek & İçecek",
    title: "Restoran grubu",
    description: "Şubeler arası personel kaydırma ve günlük malzeme takibi için Cloudylog kullanılıyor.",
  },
  {
    sector: "Özel Yazılım",
    title: "Lojistik firması",
    description: "Araç ve sürücü takibi için şirkete özel bir web uygulaması geliştirildi.",
  },
];

export default function References() {
  return (
    <section id="referanslar" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-blue-600 font-medium">Referanslar</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Birlikte çalıştığımız işletmeler</h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {references.map((item, index) => (
            <div
              key={item.title}
              className={`p-8 rounded-xl border border-gray-200 ${index === 0 ? "md:col-span-2 bg-gray-900 text-white border-none" : ""}`}
            >
              <span className="inline-block px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700">
                {item.sector}
              </span>
              <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
              <p className={`mt-2 ${index === 0 ? "text-gray-300" : "text-gray-600"}`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}