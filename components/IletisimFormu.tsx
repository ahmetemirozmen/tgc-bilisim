import { hizmetler } from "@/lib/hizmetler";

const alanStili =
  "mt-2 w-full rounded-md border border-cizgi bg-white px-3 py-2 focus:border-kobalt focus:outline-none focus:ring-2 focus:ring-kobalt/20";

export default function IletisimFormu() {
  return (
    <form className="space-y-5">
      <div>
        <label htmlFor="ad" className="font-medium">
          Adınız
        </label>
        <input id="ad" name="ad" type="text" className={alanStili} />
      </div>

      <div>
        <label htmlFor="eposta" className="font-medium">
          E-posta adresiniz
        </label>
        <input id="eposta" name="eposta" type="email" className={alanStili} />
      </div>

      <div>
        <label htmlFor="hizmet" className="font-medium">
          İlgilendiğiniz hizmet
        </label>
        <select id="hizmet" name="hizmet" className={alanStili}>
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
        <textarea id="mesaj" name="mesaj" rows={5} className={alanStili} />
      </div>

      <button
        type="submit"
        className="rounded-md bg-kobalt px-5 py-3 font-medium text-white hover:bg-kobalt-koyu"
      >
        Mesajı gönder
      </button>
    </form>
  );
}