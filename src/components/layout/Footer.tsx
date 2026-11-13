import Link from "next/link";
import { footerLinks, mainNav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-ivory">
      <div className="container-lux grid gap-14 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12 lg:gap-10">
        {/* Brand + newsletter */}
        <div className="lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm font-serif text-2xl font-light leading-snug text-ivory/85">
            Dal 1920, la luce di Murano soffiata a mano e reinterpretata con i designer del nostro tempo.
          </p>
          <form className="mt-8 max-w-sm" action="#" aria-label="Iscrizione newsletter">
            <label htmlFor="newsletter" className="eyebrow text-ivory/60">
              Newsletter
            </label>
            <div className="mt-3 flex border-b border-ivory/30 focus-within:border-accent">
              <input
                id="newsletter"
                type="email"
                required
                placeholder="La tua email"
                className="w-full bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <button type="submit" className="eyebrow shrink-0 pl-4 text-accent hover:text-ivory">
                Iscriviti
              </button>
            </div>
          </form>
        </div>

        {/* Contatti */}
        <div className="lg:col-span-3">
          <h2 className="eyebrow text-ivory/50">Contatti</h2>
          <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-ivory/80">
            <p>{site.address.street}</p>
            <p>{site.address.city}</p>
            <p>{site.address.country}</p>
            <p className="pt-3">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline hover:text-accent">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="link-underline hover:text-accent">
                {site.email}
              </a>
            </p>
            <p className="pt-3 text-ivory/50">{site.hours}</p>
          </address>
        </div>

        {/* Link utili */}
        <nav aria-label="Link utili" className="grid grid-cols-2 gap-8 md:col-span-2 lg:col-span-4">
          <div>
            <h2 className="eyebrow text-ivory/50">Esplora</h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-ivory/50">Assistenza</h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col gap-5 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · P.IVA 00000000000
          </p>
          <ul className="flex gap-6" aria-label="Social">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
