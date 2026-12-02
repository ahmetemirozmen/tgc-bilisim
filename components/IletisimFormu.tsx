"use client";

import { useActionState } from "react";
import { mesajGonder, type FormDurumu } from "@/app/actions";
import { hizmetler } from "@/lib/hizmetler";

const baslangicDurumu: FormDurumu = { basarili: false, mesaj: "" };

const alanStili =
  "mt-2 w-full rounded-md border border-cizgi bg-white px-3 py-2 focus:border-kobalt focus:outline-none focus:ring-2 focus:ring-kobalt/20";

const hataStili = "mt-1 text-sm text-red-700";

export default function IletisimFormu() {
  const [durum, formAction, gonderiliyor] = useActionState(mesajGonder, baslangicDurumu);

  if (durum.basarili) {
    return (
      <div role="status">
        <p className="font-display text-2xl font-bold">Mesajınız gönderildi</p>
        <p className="mt-3 text-murekkep/70">
          {durum.mesaj} Bir iş günü içinde size dönüş yapacağız.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-5">
      {durum.mesaj && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">
          {durum.mesaj}
        </p>
      )}

      <div>
        <label htmlFor="ad" className="font-medium">
          Adınız
        </label>
        <input
          id="ad"
          name="ad"
          type="text"
          defaultValue={durum.degerler?.ad}
          aria-invalid={Boolean(durum.hatalar?.ad)}
          className={alanStili}
        />
        {durum.hatalar?.ad && <p className={hataStili}>{durum.hatalar.ad}</p>}
      </div>

      <div>
        <label htmlFor="eposta" className="font-medium">
          E-posta adresiniz
        </label>
        <input
          id="eposta"
          name="eposta"
          type="email"
          defaultValue={durum.degerler?.eposta}
          aria-invalid={Boolean(durum.hatalar?.eposta)}
          className={alanStili}
        />
        {durum.hatalar?.eposta && <p className={hataStili}>{durum.hatalar.eposta}</p>}
      </div>

      <div>
        <label htmlFor="hizmet" className="font-medium">
          İlgilendiğiniz hizmet
        </label>
        <select
          id="hizmet"
          name="hizmet"
          defaultValue={durum.degerler?.hizmet ?? ""}
          className={alanStili}
        >
          <option value="">Henüz emin değilim</option>
          {hizmetler.map((hizmet) => (
            <option key={hizmet.baslik} value={hizmet.baslik}>
              {hizmet.baslik}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="mesaj" className="font-medium">
          Mesajınız
        </label>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={5}
          defaultValue={durum.degerler?.mesaj}
          aria-invalid={Boolean(durum.hatalar?.mesaj)}
          className={alanStili}
        />
        {durum.hatalar?.mesaj && <p className={hataStili}>{durum.hatalar.mesaj}</p>}
      </div>

      <button
        type="submit"
        disabled={gonderiliyor}
        className="rounded-md bg-kobalt px-5 py-3 font-medium text-white hover:bg-kobalt-koyu disabled:opacity-60"
      >
        {gonderiliyor ? "Gönderiliyor…" : "Mesajı gönder"}
      </button>
    </form>
  );
}