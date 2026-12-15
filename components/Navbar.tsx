"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
    { name: "Cloudylog", href: "/#cloudylog"},
    { name: "Hizmetler", href: "/#hizmetler"},
    { name: "Referanslar", href: "/#referanslar"},
    { name: "İletişim", href: "/iletisim"},
];

export default function Navbar(){
    const [open, setOpen] = useState(false);

    return (
        <nav className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/">
                    <Image src="/logo.png" alt="TGC Bilişim" width={176} height={32} priority />
                </Link>

                <div className="hidden md:flex gap-8">
                    {links.map((link) => (
                        <Link key={link.name} href={link.href} className="text-gray-600 hover:text-blue-600">
                        {link.name}
                        </Link>
                    ))}
                </div>

                <Link href="/iletisim" className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                Demo İsteyin
                </Link>

                <button onClick={() => setOpen(!open)} className="md:hidden">
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {open && (
                <div className="md:hidden px-6 pb-4 flex flex-col gap-4">
                    {links.map((link) => (
                        <Link key={link.name} href={link.href} onClick={() => setOpen(false)} className="text-gray-600">
                        {link.name}
                        </Link>
                    ))}
                    <Link href="/iletisim" onClick={() => setOpen(false)} className="bg-blue-600 text-white px-5 py-2 rounded-lg text-center">
                    Demo İsteyin
                    </Link>
                </div>
            )}
        </nav>
    )
}