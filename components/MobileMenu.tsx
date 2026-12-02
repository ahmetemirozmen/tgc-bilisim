"use client";

import Link from "next/link";
import { useState } from "react";
import { menuLinkleri } from "@/lib/menu";

export default function MobileMenu() {
  const [acik, setAcik] = useState(false);

  function kapat() {
    setAcik(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setAcik(!acik)}
        aria-expanded={acik}
        aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
        className="rounded-md p-2 text-2xl leading-none hover:bg-zemin"
      >
        {acik ? "✕" : "☰"}
      </button>

      {acik && (
        <ul className="absolute inset-x-0 top-full border-b border-cizgi bg-white px-6 py-4">
          {menuLinkleri.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={kapat} className="block py-3 hover:text-kobalt">
                {link.etiket}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link
              href="/#iletisim"
              onClick={kapat}
              className="block rounded-md bg-kobalt px-4 py-3 text-center text-white hover:bg-kobalt-koyu"
            >
              İletişime geçin
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}
