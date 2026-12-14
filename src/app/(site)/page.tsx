import Link from "next/link";
import { demos, site } from "@/lib/site";
import { ButtonLink, Check, Eyebrow, SectionHeading, Arrow } from "@/components/ui";
import { DemoCard } from "@/components/DemoCard";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import { PricingCards } from "@/components/PricingCards";
import { CtaBand } from "@/components/CtaBand";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";

export default function HomePage() {
  const { hero, branches, problem, demosIntro, process, pricingTeaser, aboutTeaser } = site.home;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_30%_20%,black_15%,transparent_65%)]" />
        <div className="pointer-events-none absolute -top-32 left-[-20%] h-[30rem] w-[30rem] rounded-full bg-lime/20 blur-[130px] sm:left-[10%]" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="font-display text-[3.1rem] leading-[0.9] font-extrabold tracking-[-0.035em] sm:text-8xl xl:text-[7.5rem]">
              {hero.titleLines.map((l, i) => (
                <span key={l} className="block animate-rise" style={{ animationDelay: `${i * 90}ms` }}>
                  {l}
                </span>
              ))}
              <span className="mt-1 block animate-rise" style={{ animationDelay: "180ms" }}>
                <span className="relative inline-block text-lime">
                  {hero.titleHighlight}
                  <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full text-lime/60" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 14C60 5 180 2 297 9" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/70 sm:text-xl animate-rise" style={{ animationDelay: "260ms" }}>
              {hero.lead}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row animate-rise" style={{ animationDelay: "340ms" }}>
              <ButtonLink href="/kontakt">{site.cta.primary}</ButtonLink>
              <ButtonLink href="/demos" variant="ghost">{site.cta.secondary}</ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-paper/70">
              {hero.badges.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-lime" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────── */}
      <div className="border-y border-line bg-ink-2 py-5" aria-label="Branchen">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-10 pr-10">
            {[...branches, ...branches].map((b, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-semibold text-paper/50 sm:text-3xl">
                {b}
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── PROBLEM ──────────────────────────────────────── */}
      <section className="container-x py-24 sm:py-36">
        <SectionHeading eyebrow={problem.eyebrow} title={problem.title} lead={problem.lead} />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {problem.points.map((p, i) => (
            <div key={p.title} className="group relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-7 sm:p-8">
              <span className="absolute right-6 top-6 font-mono text-xs text-mute">0{i + 1}</span>
              <p className="font-display text-5xl font-extrabold tracking-tight text-paper/25 line-through decoration-red-500/70 decoration-[3px] sm:text-6xl">
                {p.stat}
              </p>
              <p className="mt-2 font-display text-xl font-bold">{p.title}</p>
              <p className="mt-4 leading-relaxed text-mute">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-6 rounded-3xl border border-lime/30 bg-[linear-gradient(120deg,rgba(212,255,58,0.12),transparent_60%)] p-7 sm:flex-row sm:items-center sm:p-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime text-ink">
            <Check className="h-7 w-7" />
          </span>
          <p className="font-display text-xl font-semibold leading-snug sm:text-2xl">{problem.solution}</p>
        </div>
      </section>

      {/* ── DEMOS ────────────────────────────────────────── */}
      <section className="border-t border-line bg-ink-2/40 py-24 sm:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={demosIntro.eyebrow} title={demosIntro.title} lead={demosIntro.lead} />
            <Link href="/demos" className="group inline-flex items-center gap-2 font-semibold text-lime">
              Alle Beispiele <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {demos.map((d, i) => (
              <DemoCard key={d.slug} demo={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ABLAUF ───────────────────────────────────────── */}
      <section className="container-x py-24 sm:py-36">
        <SectionHeading eyebrow={process.eyebrow} title={process.title} />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col rounded-3xl border border-line bg-ink-2 p-7">
              <div className="flex items-center justify-between">
                <span className="font-display text-6xl font-extrabold leading-none text-lime">{i + 1}</span>
                <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mute">{s.duration}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-mute">{s.text}</p>
              {i < process.steps.length - 1 && (
                <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-ink lg:flex">
                  <Arrow className="h-3 w-3" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* ── PREISE ───────────────────────────────────────── */}
      <section className="border-t border-line py-24 sm:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={pricingTeaser.eyebrow} title={pricingTeaser.title} lead={pricingTeaser.lead} />
            <Link href="/preise" className="group inline-flex items-center gap-2 font-semibold text-lime">
              Alle Details & FAQ <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-14">
            <PricingCards compact />
          </div>
        </div>
      </section>

      {/* ── ÜBER MICH ────────────────────────────────────── */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <PhotoPlaceholder className="mx-auto w-full max-w-md" />
          <div>
            <Eyebrow>{aboutTeaser.eyebrow}</Eyebrow>
            <h2 className="font-display text-[2.5rem] leading-[0.95] font-bold tracking-tight sm:text-6xl">{aboutTeaser.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">{aboutTeaser.text}</p>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
              {site.about.facts.map((f) => (
                <div key={f.label}>
                  <p className="font-display text-3xl font-extrabold text-lime sm:text-4xl">{f.value}</p>
                  <p className="mt-1 text-xs text-mute sm:text-sm">{f.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/ueber-mich" variant="ghost">{aboutTeaser.link}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none">
      {/* Phone */}
      <div className="relative mx-auto w-[78%] rotate-[3deg] rounded-[2.6rem] border border-white/15 bg-ink-3 p-2.5 shadow-[0_40px_120px_-30px_rgba(212,255,58,0.35)] animate-float [--r:3deg]">
        <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <div className="overflow-hidden rounded-[2.1rem] bg-[#f6efe3] text-[#3b2a1e]">
          <div className="relative overflow-hidden px-5 pt-12 pb-6">
            <div className="absolute -right-10 top-6 h-36 w-36 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffd27a,#e9883e_55%,#b8532b)]" />
            <p className="relative font-playfair text-sm italic">Sole</p>
            <p className="relative mt-8 text-[9px] uppercase tracking-[0.3em] text-[#b8532b]">Cucina italiana</p>
            <p className="relative mt-1 font-playfair text-[2.1rem] leading-[0.95]">
              Trattoria<br /><em className="text-[#b8532b]">Sole</em>
            </p>
            <span className="relative mt-4 inline-block rounded-full bg-[#3b2a1e] px-3.5 py-2 text-[10px] text-[#f6efe3]">Tisch reservieren</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 px-5">
            {["#c9693a", "#7d8b4e", "#e3b45c"].map((c) => (
              <div key={c} className="h-12 rounded-lg" style={{ background: `linear-gradient(135deg, ${c}, #3b2a1e)` }} />
            ))}
          </div>
          <div className="space-y-2 px-5 pb-7 pt-5">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#b8532b]">Speisekarte</p>
            {[["Bruschetta", "12.50"], ["Tagliatelle al ragù", "26.–"], ["Tiramisù", "11.–"]].map(([n, p]) => (
              <div key={n} className="flex justify-between border-b border-dashed border-[#3b2a1e]/20 pb-2 font-playfair text-[13px]">
                <span>{n}</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Floating chips */}
      <div className="absolute -left-2 top-[18%] rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8 animate-float [--r:-4deg] [animation-delay:-2s]">
        <p className="flex items-center gap-2 text-xs text-mute"><span className="h-2 w-2 rounded-full bg-[#28c840]" /> Neue Reservation</p>
        <p className="mt-1 text-sm font-semibold">Tisch für 4 · 19:30</p>
      </div>
      <div className="absolute -right-2 bottom-[16%] rounded-2xl bg-lime px-4 py-3 text-ink shadow-xl sm:-right-6 animate-float [--r:5deg] [animation-delay:-4s]">
        <p className="text-xs font-medium">Google Bewertung</p>
        <p className="mt-0.5 font-display text-lg font-bold">★★★★★ 4.9</p>
      </div>
      <div className="absolute -bottom-4 left-[6%] rounded-full border border-white/10 bg-ink-2/90 px-4 py-2 font-mono text-xs text-paper/80 shadow-xl backdrop-blur">
        PageSpeed <span className="text-lime">100</span>
      </div>
    </div>
  );
}
