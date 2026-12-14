import { site } from "@/lib/site";

/** Platzhalter für dein Foto. Ersetze ihn später z.B. durch <Image src="/lennox.jpg" … />. */
export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#ddd6c8,#c9c0ae)]">
        <svg viewBox="0 0 200 250" className="absolute inset-x-0 bottom-0 w-full text-[#b3a993]" aria-hidden="true">
          <circle cx="100" cy="98" r="40" fill="currentColor" />
          <path d="M24 250c0-58 34-92 76-92s76 34 76 92z" fill="currentColor" />
        </svg>
        <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1.5 text-xs text-muted">{site.about.photoNote}</span>
      </div>
      <figcaption className="mt-3 flex justify-between text-sm text-muted">
        <span>Lennox, Webentwickler</span>
        <span>{site.region}</span>
      </figcaption>
    </figure>
  );
}
