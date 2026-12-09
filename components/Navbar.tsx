import Link from "next/link";

const links = [
    { name: "Cloudylog", href: "#cloudylog"},
    { name: "Hizmetler", href: "#hizmetler"},
    { name: "Referanslar", href: "#referanslar"},
    { name: "İletişim", href: "/iletisim"},
];

export default function Navbar(){
    return (
        <nav className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-blue-600">
                TGC Bilişim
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
            </div>
        </nav>
    )
}