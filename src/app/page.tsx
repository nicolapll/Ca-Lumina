import { Reveal } from "@/components/ui/Reveal";

// Segnaposto: la home vera verrà costruita nel prossimo passo.
export default function HomePage() {
  return (
    <section className="container-lux flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <Reveal>
        <p className="eyebrow text-secondary-dark">Murano · dal 1920</p>
      </Reveal>
      <Reveal delay={120}>
        <h1 className="mt-6 text-5xl md:text-7xl">
          Vetreria <em className="text-secondary">Ca&rsquo; Lumina</em>
        </h1>
      </Reveal>
      <Reveal delay={240}>
        <p className="mt-6 max-w-md text-muted">Layout condiviso pronto. Le pagine di contenuto arriveranno a breve.</p>
      </Reveal>
    </section>
  );
}
