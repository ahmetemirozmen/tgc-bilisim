import { Users, CalendarClock, Package, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Personel Yönetimi",
    description: "Çalışan bilgileri, belgeler ve izinler tek bir yerde. Kim nerede, ne zamandır çalışıyor hemen görün.",
  },
{
    icon: CalendarClock,
    title: "Vardiya Planlama",
    description: "Haftalık vardiyaları birkaç tıklamayla hazırlayın. Değişiklikler çalışanların telefonuna anında düşsün.",
  },
  {
    icon: Package,
    title: "Stok Takibi",
    description: "Giriş ve çıkışları kaydedin, azalan ürünler için otomatik uyarı alın.",
  },
  {
    icon: BarChart3,
    title: "Raporlar",
    description: "Mesai saatleri, personel maliyeti ve stok hareketleri için hazır raporlar.",
  },
];

export default function Features() {
  return (
    <section id="cloudylog" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-blue-600 font-medium">Ürünümüz</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Cloudylog ile her şey tek panelde</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Excel dosyaları, kağıt çizelgeler ve ayrı ayrı programlar yerine işletmenizin günlük
          işlerini tek bir bulut uygulamasından yönetin.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 border border-gray-200 rounded-xl">
              <feature.icon className="text-blue-600" size={32} />
              <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}