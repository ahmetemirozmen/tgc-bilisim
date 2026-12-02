"use server";

export type FormDurumu = {
  basarili: boolean;
  mesaj: string;
  hatalar?: {
    ad?: string;
    eposta?: string;
    mesaj?: string;
  };
  degerler?: {
    ad: string;
    eposta: string;
    hizmet: string;
    mesaj: string;
  };
};

export async function mesajGonder(
  _oncekiDurum: FormDurumu,
  formData: FormData,
): Promise<FormDurumu> {
  const ad = String(formData.get("ad") ?? "").trim();
  const eposta = String(formData.get("eposta") ?? "").trim();
  const hizmet = String(formData.get("hizmet") ?? "");
  const mesaj = String(formData.get("mesaj") ?? "").trim();

  const hatalar: FormDurumu["hatalar"] = {};

  if (ad.length < 2) {
    hatalar.ad = "Lütfen adınızı yazın.";
  }
  if (!eposta.includes("@") || !eposta.includes(".")) {
    hatalar.eposta = "Geçerli bir e-posta adresi yazın.";
  }
  if (mesaj.length < 10) {
    hatalar.mesaj = "Mesajınız en az 10 karakter olmalı.";
  }

  if (Object.keys(hatalar).length > 0) {
    return {
      basarili: false,
      mesaj: "Formda düzeltilmesi gereken alanlar var.",
      hatalar,
      degerler: { ad, eposta, hizmet, mesaj },
    };
  }

  // Gerçek bir projede burada e-posta gönderilir ya da veritabanına kaydedilir.
  console.log("Yeni mesaj geldi:", { ad, eposta, hizmet, mesaj });

  return {
    basarili: true,
    mesaj: `Teşekkürler ${ad}, mesajınız bize ulaştı.`,
  };
}