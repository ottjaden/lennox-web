import Link from "next/link";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "light" | "accent";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium transition-colors duration-200";
  const styles = {
    primary: "bg-fg text-bg hover:bg-accent",
    outline: "border border-fg/20 text-fg hover:border-fg",
    light: "bg-bg text-fg hover:bg-white",
    accent: "bg-accent text-white hover:bg-bg hover:text-fg",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Kleine Abschnitts-Bezeichnung, z.B. «— Das Problem» */
export function Label({ children, className = "", light = false }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={`mb-6 flex items-center gap-3 text-sm font-medium ${light ? "text-bg/60" : "text-muted"} ${className}`}>
      <span className={`h-px w-8 ${light ? "bg-bg/40" : "bg-fg/40"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  lead,
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Label>{label}</Label>
      <h2 className="font-display text-[2.4rem] leading-[1] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
        {title}
      </h2>
      {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

/** Kursives Serifen-Wort innerhalb einer Headline */
export function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-normal tracking-normal italic">{children}</em>;
}

export function PageHero({ label, title, lead }: { label: string; title: React.ReactNode; lead?: string }) {
  return (
    <section className="pt-32 pb-14 sm:pt-44 sm:pb-20">
      <div className="container-x">
        <Label>{label}</Label>
        <h1 className="max-w-5xl font-display text-[3rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-7xl lg:text-[5.5rem] animate-rise">
          {title}
        </h1>
        {lead && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{lead}</p>}
      </div>
    </section>
  );
}
