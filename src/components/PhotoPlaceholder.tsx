import { site } from "@/lib/site";

/** Platzhalter für dein Foto. Ersetze ihn später z.B. durch <Image src="/lennox.jpg" … />. */
export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-3 rotate-[-4deg] rounded-[2.2rem] border border-lime/40" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,#2c2c34,#121214_70%)]">
        <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay" />
        <svg viewBox="0 0 200 250" className="absolute inset-x-0 bottom-0 w-full text-white/[0.07]" aria-hidden="true">
          <circle cx="100" cy="95" r="42" fill="currentColor" />
          <path d="M20 250c0-60 36-95 80-95s80 35 80 95z" fill="currentColor" />
        </svg>
        <div className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1.5 font-mono text-[11px] text-mute backdrop-blur">
          📷 {site.about.photoNote}
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-lime px-4 py-3 text-ink">
          <div>
            <p className="font-display text-lg font-bold leading-tight">Lennox</p>
            <p className="text-xs">Webentwickler · {site.region}</p>
          </div>
          <span className="text-2xl">👋</span>
        </div>
      </div>
    </div>
  );
}
