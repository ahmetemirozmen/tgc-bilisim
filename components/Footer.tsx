import Link from "next/link";
import Image from "next/image";

const links = [
  { name: "Cloudylog", href: "/#cloudylog" },
  { name: "Hizmetler", href: "/#hizmetler" },
  { name: "Referanslar", href: "/#referanslar" },
  { name: "İletişim", href: "/iletisim" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <Image src="/logo.png" alt="TGC Bilişim" width={176} height={32} />
          <p className="mt-4 text-gray-600">
            İşletmeler için bulut tabanlı yazılımlar geliştiren teknoloji şirketi.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Sayfalar</h3>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-gray-600 hover:text-blue-600">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">İletişim</h3>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li>TGC Bilişim ve Yazılım A.Ş.</li>
            <li>destek@ornek.com</li>
            <li>0 (000) 000 00 00</li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <p className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} TGC Bilişim. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}