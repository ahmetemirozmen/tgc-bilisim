export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="font-display text-5xl font-bold">TGC Bilişim</h1>
      <p className="mt-4 text-lg text-murekkep/70">
        İşletmeniz için web siteleri, yazılımlar ve teknik destek.
      </p>
      <div className="mt-8 flex gap-3">
        <span className="rounded-md bg-kobalt px-4 py-2 text-white">Kobalt</span>
        <span className="rounded-md bg-sinyal px-4 py-2">Sinyal</span>
      </div>
    </main>
  );
}