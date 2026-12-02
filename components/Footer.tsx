import Link from "next/link";
import { menuLinkleri } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="bg-murekkep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="size-2.5 rounded-full bg-sinyal" aria-hidden="true" />
            TGC Bilişim
          </p>
          <p className="mt-4 max-w-xs text-white/70">
            İşletmeler için web tasarım, yazılım geliştirme ve teknik destek.
          </p>
        </div>

        <nav aria-label="Alt menü">
          <p className="font-medium">Sayfalar</p>
          <ul className="mt-4 space-y-2 text-white/70">
            <li>
              <Link href="/hizmetler" className="hover:text-white">
                Tüm hizmetler
              </Link>
            </li>
            {menuLinkleri.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.etiket}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-medium">İletişim</p>
          <ul className="mt-4 space-y-2 text-white/70">
            <li>0 (212) 000 00 00</li>
            <li>iletisim@ornek.com</li>
            <li>Hafta içi 09.00–18.00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-sm text-white/50">
          © 2026 TGC Bilişim. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
