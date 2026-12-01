import Head from "next/head";
import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <nav>
        <Link href="/">TGC Bilişim</Link>
        <ul>
          <li><Link href="/#hizmetler">Hizmetler</Link></li>
          <li><Link href="/#hakkimizda">Hakkımızda</Link></li>
          <li><Link href="/#iletisim">İletişim</Link></li>
        </ul>
      </nav>
    </header>
  );
}