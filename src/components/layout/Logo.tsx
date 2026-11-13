import Image from "next/image";
import Link from "next/link";

type Props = {
  /** "dark" su fondi chiari, "light" su fondi scuri */
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
};

export function Logo({ tone = "dark", className = "", onClick }: Props) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Vetreria Ca' Lumina, torna alla home"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <Image
        src={tone === "light" ? "/logo-light.svg" : "/logo.svg"}
        alt=""
        width={44}
        height={44}
        priority
        className="h-9 w-9 md:h-11 md:w-11"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.45rem] tracking-tight md:text-[1.7rem] ${
            tone === "light" ? "text-ivory" : "text-primary"
          }`}
        >
          Ca&rsquo; Lumina
        </span>
        <span
          className={`mt-1 hidden text-[0.55rem] uppercase tracking-[0.34em] sm:block ${
            tone === "light" ? "text-ivory/60" : "text-muted"
          }`}
        >
          Vetreria · Murano
        </span>
      </span>
    </Link>
  );
}
