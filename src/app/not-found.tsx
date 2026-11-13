import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow text-secondary-dark">In lavorazione</p>
      <h1 className="mt-5 text-4xl md:text-6xl">Questa pagina è ancora in fornace</h1>
      <Link href="/" className="eyebrow link-underline mt-10 pb-1">
        Torna alla home
      </Link>
    </section>
  );
}
