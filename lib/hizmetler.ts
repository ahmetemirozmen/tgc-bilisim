export type Hizmet = {
  baslik: string;
  aciklama: string;
  ornekler: string[];
};

export const hizmetler: Hizmet[] = [
  {
    baslik: "Web tasarım",
    aciklama:
      "İşletmenizi internette doğru anlatan, telefonda da rahat açılan siteler kuruyoruz.",
    ornekler: [
      "Kurumsal tanıtım siteleri",
      "Online randevu ve sipariş formları",
      "Mevcut sitenin yenilenmesi",
    ],
  },
  {
    baslik: "Yazılım geliştirme",
    aciklama:
      "Excel tablolarıyla yürüyen işlerinizi size özel, kullanımı kolay programlara taşıyoruz.",
    ornekler: [
      "Stok ve sipariş takibi",
      "Müşteri kayıtları",
      "Raporlama ekranları",
    ],
  },
  {
    baslik: "Teknik destek",
    aciklama:
      "Bilgisayar ve yazıcılarınız aksadığında uzaktan ya da yerinde çözüyoruz.",
    ornekler: [
      "Bakım ve onarım",
      "Yedekleme kurulumu",
      "Yeni bilgisayarların hazırlanması",
    ],
  },
  {
    baslik: "Kurumsal e-posta",
    aciklama:
      "Şirketinizin adıyla biten, güvenli ve her cihazdan erişilebilen e-posta adresleri kuruyoruz.",
    ornekler: [
      "ad@sirketiniz.com adresleri",
      "Telefon ve bilgisayar kurulumu",
      "Eski e-postaların taşınması",
    ],
  },
];