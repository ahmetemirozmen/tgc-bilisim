import { Code, Plug, Headphones } from "lucide-react";
import icon from "lucide-react/icons/";

const services = [
    {
        icon: Code,
        title: "Özel Yazılım Geliştirme",
        description: "Hazır programların yetmediği yerde işletmenize özel web ve mobil uygulamalar geliştiriyoruz.",
    },
    {
        icon: Plug,
        title: "Kurulum ve Entegrasyon",
        description: "Cloudylog'u muhasebe programınıza, e-faturaya ve kartlı giriş sistemlerinize bağlıyoruz.",
    },
    {
        icon: Headphones,
        title: "Eğitim ve Destek",
        description: "Ekibinize kullanım eğitimi veriyoruz, sonrasında Türkçe destek hattımızla yanınızda oluyoruz."
    },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-blue-600 font-medium">Hizmetlerimiz</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Neler yapıyoruz?</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Cloudylog'un yanında işletmelerin yazılım ihtiyaçlarına uçtan uca çözüm sunuyoruz.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="p-8 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-100">
                <service.icon className="text-blue-600" size={24} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}