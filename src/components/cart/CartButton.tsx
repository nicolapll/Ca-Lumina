"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function CartButton() {
  const { count } = useCart();
  const label = count === 1 ? "Carrello, 1 articolo" : `Carrello, ${count} articoli`;

  return (
    <Link
      href="/carrello"
      aria-label={label}
      className="group relative inline-flex h-11 w-11 items-center justify-center text-primary transition-colors hover:text-secondary-dark"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span
        aria-hidden="true"
        className={`absolute right-0.5 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-normal leading-none text-white transition-all duration-500 ease-lux ${
          count > 0 ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {count > 99 ? "99+" : count}
      </span>
    </Link>
  );
}
