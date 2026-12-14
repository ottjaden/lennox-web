import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#161514" />
      <path d="M20 14h8v28h14v8H20z" fill="#f3f0e9" />
      <circle cx="47" cy="46" r="4.5" fill="#d93a26" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-baseline" aria-label={`${site.name} – Startseite`}>
      <span className={`font-display text-xl font-semibold tracking-[-0.03em] ${light ? "text-bg" : "text-fg"}`}>
        Lennox Studio
      </span>
      <span className="text-xl font-bold leading-none text-accent">.</span>
    </Link>
  );
}
