import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--color-lime)" />
      <path d="M20 14h9v27h17v9H20z" fill="var(--color-ink)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name} – Startseite`}>
      <LogoMark className="h-8 w-8 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-display text-lg font-bold tracking-tight">
        Lennox<span className="text-mute font-medium"> Studio</span>
      </span>
    </Link>
  );
}
