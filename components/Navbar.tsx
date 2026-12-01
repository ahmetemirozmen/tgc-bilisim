import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-cizgi bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="size-2.5 rounded-full bg-sinyal" aria-hidden="true" />
          TGC Bilişim
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          <li>
            <Link href="/#hizmetler" className="hover:text-kobalt">
              Hizmetler
            </Link>
          </li>
          <li>
            <Link href="/#hakkimizda" className="hover:text-kobalt">
              Hakkımızda
            </Link>
          </li>
          <li>
            <Link href="/#referanslar" className="hover:text-kobalt">
              Referanslar
            </Link>
          </li>
          <li>
            <Link
              href="/#iletisim"
              className="rounded-md bg-kobalt px-4 py-2 text-white hover:bg-kobalt-koyu"
            >
              İletişime geçin
            </Link>
          </li>
        </ul>

        <MobileMenu />
      </nav>
    </header>
  );
}