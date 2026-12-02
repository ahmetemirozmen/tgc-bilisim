import Link from "next/link";

export default function SayfaBulunamadi() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-28 md:py-40">
      <p className="flex items-center gap-2 text-sm font-medium text-murekkep/60">
        <span className="size-2.5 rounded-full bg-red-600" aria-hidden="true" />
        Hata 404
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">
        Aradığınız sayfa bulunamadı.
      </h1>
      <p className="mt-6 max-w-prose text-lg text-murekkep/70">
        Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-md bg-kobalt px-5 py-3 font-medium text-white hover:bg-kobalt-koyu"
      >
        Ana sayfaya dönün
      </Link>
    </main>
  );
}