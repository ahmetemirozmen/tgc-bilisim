export type Referans = {
  isim: string;
  isletme: string;
  yorum: string;
};

export const referanslar: Referans[] = [
  {
    isim: "Ahmet Emir Özmen",
    isletme: "Özmen Eczanesi",
    yorum:
      "Stok takibini artık defterle değil, TGC'nin yazdığı programla yapıyoruz. Ay sonu sayımı yarım güne indi.",
  },
  {
    isim: "Yusuf Yılmaz",
    isletme: "Yılmaz Otomotiv",
    yorum:
      "Sitemiz yenilendikten sonra telefonla gelen randevu talepleri belirgin şekilde arttı.",
  },
  {
    isim: "Ali Mert Bostan",
    isletme: "Bostan Muhasebe",
    yorum:
      "Bilgisayarlarımızda bir sorun olduğunda aynı gün geliyorlar. Bizim için en önemlisi bu.",
  },
];