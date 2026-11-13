"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { mainNav, site } from "@/lib/site";
import { Logo } from "./Logo";

type Props = {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

export function MobileMenu({ open, onClose, isActive }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Blocca lo scroll della pagina, chiude con Esc e porta il focus nel menu
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-50 flex flex-col bg-primary text-ivory transition-[opacity,visibility] duration-500 ease-lux lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <Logo tone="light" onClick={onClose} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Chiudi il menu"
          className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      <nav aria-label="Menu principale" className="container-lux flex flex-1 flex-col justify-center">
        <ul className="space-y-2">
          {mainNav.map((item, i) => (
            <li
              key={item.href}
              className={`transition-all duration-700 ease-lux ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group flex items-baseline gap-5 py-2 font-serif text-5xl font-light sm:text-6xl"
              >
                <span className="eyebrow text-accent/80">0{i + 1}</span>
                <span className="transition-colors duration-300 group-hover:text-accent group-aria-[current=page]:italic">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-lux border-t border-ivory/15 py-8 text-sm text-ivory/70">
        <p>{site.address.street}</p>
        <p>{site.address.city}</p>
        <div className="mt-5 flex gap-6">
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="eyebrow hover:text-accent">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
