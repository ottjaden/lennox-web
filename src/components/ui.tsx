import Link from "next/link";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98]";
  const styles = {
    primary: "bg-lime text-ink hover:bg-white shadow-[0_0_0_0_rgba(212,255,58,0.5)] hover:shadow-[0_0_40px_-6px_rgba(212,255,58,0.6)]",
    ghost: "border border-line text-paper hover:border-paper/60 hover:bg-white/5",
    dark: "bg-ink text-paper hover:bg-ink-3",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-lime ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-glow" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className = "",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-[2.5rem] leading-[0.95] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{lead}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="container-x relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display text-5xl leading-[0.92] font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl animate-rise">
          {title}
        </h1>
        {lead && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl">{lead}</p>}
      </div>
    </section>
  );
}
