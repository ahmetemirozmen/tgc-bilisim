import Link from "next/link";

export default function CallToAction() {
    return(
        <section className="bg-blue-600 text-white">
            <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold">
                    İşletmeniz için Cloudylog&apos;u deneyin
                </h2>
                <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
                    Size uygun kurulumu birlikte planlayalım. Demo talebinizi bırakın,
                    bir iş günü içinde sizinle iletişime geçelim.
                </p>
                <Link href="/iletisim" className="mt-8 inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50">
                Demo İsteyin</Link>
            </div>
        </section>
    );
}