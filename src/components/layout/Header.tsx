"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/site";
import { CartButton } from "@/components/cart/CartButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Chiude il menu quando cambia pagina
  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ease-lux ${
          scrolled
            ? "border-b border-line bg-background/90 backdrop-blur-md"
            : "border-b border-transparent bg-background"
        }`}
      >
        <div
          className={`container-lux grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ease-lux ${
            scrolled ? "h-16 md:h-20" : "h-20 md:h-24"
          }`}
        >
          {/* Sinistra: hamburger (mobile) / menu (desktop) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Apri il menu"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="-ml-2.5 inline-flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span aria-hidden="true" className="flex w-6 flex-col gap-[7px]">
                <span className="h-px w-full bg-primary" />
                <span className="h-px w-2/3 bg-primary" />
              </span>
            </button>

            <nav aria-label="Menu principale" className="hidden lg:block">
              <ul className="flex items-center gap-10">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="eyebrow link-underline pb-1 text-primary transition-colors hover:text-secondary-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Centro: logo */}
          <Logo />

          {/* Destra: carrello */}
          <div className="flex items-center justify-end gap-2">
            <Link
              href="/contatti"
              className="eyebrow link-underline mr-4 hidden pb-1 text-muted transition-colors hover:text-primary xl:inline"
            >
              Showroom Murano
            </Link>
            <CartButton />
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} isActive={isActive} />
    </>
  );
}
