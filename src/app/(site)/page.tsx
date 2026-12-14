import Link from "next/link";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import { site } from "@/lib/site";
import { ButtonLink, Em, Label, SectionHeading, Arrow } from "@/components/ui";
import { DemoGrid } from "@/components/DemoGrid";
import { PricingCards } from "@/components/PricingCards";
import { CtaBand } from "@/components/CtaBand";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";

export default function HomePage() {
  const { hero, branches, problem, demosIntro, process, pricingTeaser, aboutTeaser } = site.home;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="pt-28 sm:pt-40">
        <div className="container-x grid items-end gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div className="animate-rise">
            <Label>{hero.eyebrow}</Label>
            <h1 className="font-display text-[3.2rem] leading-[0.95] font-semibold tracking-[-0.045em] sm:text-[5.5rem] xl:text-[6.5rem]">
              {hero.title}
              <br />
              <Em>{hero.titleSerif}</Em>
              <br />
              <span className="text-accent">{hero.titleHighlight}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.lead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href="/kontakt">{site.cta.primary}</ButtonLink>
              <Link href="/demos" className="group inline-flex items-center gap-2 font-medium underline decoration-fg/30 underline-offset-[6px] hover:decoration-fg">
                {site.cta.secondary}
              </Link>
            </div>
          </div>
          <HeroPhone />
        </div>

        <div className="container-x mt-20 sm:mt-28">
          <dl className="grid border-t border-fg sm:grid-cols-3">
            {hero.facts.map((f, i) => (
              <div key={f.label} className={`py-6 sm:py-8 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l sm:pl-8" : ""}`}>
                <dt className="font-display text-3xl font-semibold tracking-[-0.03em]">{f.value}</dt>
                <dd className="mt-1 text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── BRANCHEN ─────────────────────────────────────── */}
      <section className="border-y border-line bg-card">
        <div className="container-x py-10 sm:py-14">
          <p className="max-w-5xl font-display text-2xl leading-snug tracking-[-0.02em] text-muted sm:text-4xl">
            Gemacht für{" "}
            {branches.map((b, i) => (
              <span key={b}>
                <span className="text-fg">{b}</span>
                {i < branches.length - 2 ? ", " : i === branches.length - 2 ? " und " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────── */}
      <section className="container-x py-24 sm:py-36">
        <SectionHeading label={problem.eyebrow} title={problem.title} lead={problem.lead} />
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {problem.points.map((p) => (
            <div key={p.title} className="border-t border-fg pt-6">
              <p className="font-serif text-5xl italic text-muted line-through decoration-accent decoration-2">{p.stat}</p>
              <p className="mt-3 font-display text-xl font-semibold tracking-[-0.01em]">{p.title}</p>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-2xl bg-dark p-8 text-bg sm:p-12">
          <p className="text-sm text-bg/55">Die Lösung</p>
          <p className="mt-3 max-w-3xl font-display text-2xl leading-snug font-medium tracking-[-0.02em] sm:text-3xl">{problem.solution}</p>
        </div>
      </section>

      {/* ── DEMOS ────────────────────────────────────────── */}
      <section className="border-t border-line bg-card py-24 sm:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading label={demosIntro.eyebrow} title={<>So könnte <Em>deine</Em> Website aussehen.</>} lead={demosIntro.lead} />
            <Link href="/demos" className="group inline-flex shrink-0 items-center gap-2 font-medium">
              Alle Beispiele <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-16">
            <DemoGrid />
          </div>
        </div>
      </section>

      {/* ── ABLAUF ───────────────────────────────────────── */}
      <section className="container-x py-24 sm:py-36">
        <SectionHeading label={process.eyebrow} title={<>In 4 Schritten <Em>online.</Em></>} />
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((s, i) => (
            <li key={s.title} className="border-t border-fg pt-6">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-4xl italic">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-muted">{s.duration}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── PREISE ───────────────────────────────────────── */}
      <section className="border-t border-line py-24 sm:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading label={pricingTeaser.eyebrow} title={pricingTeaser.title} lead={pricingTeaser.lead} />
            <Link href="/preise" className="group inline-flex shrink-0 items-center gap-2 font-medium">
              Alle Details & FAQ <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-16">
            <PricingCards compact />
          </div>
        </div>
      </section>

      {/* ── ÜBER MICH ────────────────────────────────────── */}
      <section className="container-x pb-24 sm:pb-36">
        <div className="grid items-center gap-12 border-t border-line pt-24 sm:pt-36 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <PhotoPlaceholder className="mx-auto w-full max-w-sm" />
          <div>
            <Label>{aboutTeaser.eyebrow}</Label>
            <h2 className="font-display text-[2.4rem] leading-[1] font-semibold tracking-[-0.035em] sm:text-6xl">
              Kein Callcenter. <Em>Einfach ich.</Em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{aboutTeaser.text}</p>
            <div className="mt-10">
              <ButtonLink href="/ueber-mich" variant="outline">{aboutTeaser.link}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function HeroPhone() {
  return (
    <Link href="/demos" className="group mx-auto block w-full max-w-[19rem] lg:mr-0" aria-label="Beispiel-Website ansehen">
      <div className="rounded-[2.6rem] bg-fg p-2.5 shadow-[0_40px_80px_-40px_rgba(22,21,20,0.6)] transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="overflow-hidden rounded-[2.1rem] bg-[#f6efe3] text-[#3b2a1e]">
          <div className="relative overflow-hidden px-5 pt-12 pb-6">
            <div className="absolute -right-10 top-6 h-36 w-36 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffd27a,#e9883e_55%,#b8532b)]" />
            <p className="relative font-playfair text-sm italic">Sole</p>
            <p className="relative mt-8 text-[9px] uppercase tracking-[0.3em] text-[#b8532b]">Cucina italiana</p>
            <p className="relative mt-1 font-playfair text-[2.1rem] leading-[0.95]">
              Trattoria
              <br />
              <em className="text-[#b8532b]">Sole</em>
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
      <p className="mt-4 text-center text-sm text-muted">
        Beispiel: Trattoria Sole <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
      </p>
    </Link>
  );
}
