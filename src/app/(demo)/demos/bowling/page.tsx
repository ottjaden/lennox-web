import type { Metadata } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/space-grotesk";
import { strike } from "@/lib/demos/bowling";
import { formatCHF } from "@/lib/site";
import { StrikeBooking } from "@/components/demos/StrikeBooking";
import { BowlingGame } from "@/components/demos/BowlingGame";
import { Counter, HoverLetters, ParallaxBall, Reveal, Tilt } from "@/components/demos/TokioFx";

export const metadata: Metadata = {
  title: "Strike Arena – Demo (Stil Tokio)",
  description: "Interaktive Demo-Website eines Bowlingcenters mit Mini-Game im Stil «Tokio», gestaltet von Lennox Studio.",
  robots: { index: false },
};

/* Stil «Tokio»: modern, interaktiv, verspielt. Schwarz, Weiss und ein kräftiges Orange. */
const marquee = ["12 Bahnen", "Schwarzlicht", "Cocktails", "Kindergeburtstage", "Firmenevents", "Smash Burger", "Offen bis 01:00"];

export default function BowlingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#0d0d0d] font-grotesk text-[#f2f2ee] [&_::selection]:bg-[#ff5a1f] [&_::selection]:text-white">
      {/* Nav */}
      <header className="sticky top-[var(--bar)] z-40 border-b border-white/10 bg-[#0d0d0d]/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#top" className="font-bebas text-3xl tracking-wide">
            Strike<span className="text-[#ff5a1f]">/</span>Arena
          </a>
          <nav className="hidden gap-8 text-sm text-white/65 md:flex">
            <a href="#spiel" className="hover:text-white">Mini-Game</a>
            <a href="#preise" className="hover:text-white">Preise</a>
            <a href="#events" className="hover:text-white">Events</a>
            <a href="#bar" className="hover:text-white">Bar</a>
          </nav>
          <a href="#buchen" className="rounded-full bg-[#ff5a1f] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0d0d0d]">
            Bahn buchen
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative">
        <div className="pointer-events-none absolute right-[-18vw] top-[8%] aspect-square w-[70vw] max-w-[620px] sm:right-[-6vw] md:top-[12%] md:w-[46vw]">
          <ParallaxBall />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0d0d0d]/60 px-3.5 py-1.5 text-xs backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#3ddc84]" /> Heute offen bis 23:00 · Baden
          </p>
          <h1 className="mt-8 font-bebas text-[27vw] leading-[0.8] tracking-tight sm:text-[22vw] lg:text-[16rem]">
            <HoverLetters text="Strike" className="block" />
            <HoverLetters text="Arena" className="block text-transparent [-webkit-text-stroke:2px_#f2f2ee]" />
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Bowling, Bar und Party unter einem Dach. {strike.lanes} Bahnen, Schwarzlicht ab 20 Uhr und Burger, die man nicht vergisst.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#buchen" className="rounded-full bg-[#ff5a1f] px-7 py-4 text-center font-semibold text-white transition-transform hover:-translate-y-0.5">
                Jetzt Bahn reservieren
              </a>
              <a href="#spiel" className="rounded-full border border-white/25 px-7 py-4 text-center font-semibold transition-colors hover:border-white">
                Erst mal üben ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Laufband */}
      <div className="-rotate-2 border-y border-[#0d0d0d] bg-[#ff5a1f] py-4 text-[#0d0d0d]">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-10 pr-10">
            {[...marquee, ...marquee, ...marquee, ...marquee].map((m, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap font-bebas text-4xl tracking-wide">
                {m} <span aria-hidden="true">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mini-Game */}
      <section id="spiel" className="scroll-mt-28 mx-auto max-w-7xl px-5 py-24 sm:py-32">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#ff5a1f]">Mini-Game</p>
          <h2 className="mt-3 max-w-3xl font-bebas text-7xl leading-[0.9] sm:text-9xl">Wirf eine Runde.</h2>
          <p className="mt-4 max-w-lg text-white/60">Zum Aufwärmen, bevor du bei uns auf der echten Bahn stehst. Schaffst du einen Strike?</p>
        </Reveal>
        <Reveal className="mt-14" delay={150}>
          <BowlingGame />
        </Reveal>
      </section>

      {/* Zahlen */}
      <section className="border-y border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4">
          {[
            [12, "", "Bahnen"],
            [6, "", "Personen pro Bahn"],
            [120, "", "Plätze für Events"],
            [365, "", "Tage im Jahr offen"],
          ].map(([v, s, l], i) => (
            <div key={l as string} className={`py-10 ${i % 2 ? "border-l border-white/10 pl-6" : ""} ${i > 1 ? "border-t border-white/10 md:border-t-0" : ""} md:border-l md:pl-8 ${i === 0 ? "md:border-l-0 md:pl-0" : ""}`}>
              <p className="font-bebas text-7xl leading-none">
                <Counter to={v as number} suffix={s as string} />
              </p>
              <p className="mt-2 text-sm text-white/55">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Buchen */}
      <section id="buchen" className="scroll-mt-28 mx-auto max-w-7xl px-5 py-24 sm:py-32">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#ff5a1f]">Online reservieren</p>
          <h2 className="mt-3 font-bebas text-7xl leading-[0.9] sm:text-9xl">Bahn buchen.</h2>
        </Reveal>
        <StrikeBooking />
      </section>

      {/* Preise */}
      <section id="preise" className="scroll-mt-28 bg-[#f2f2ee] text-[#0d0d0d]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.25em] text-[#ff5a1f]">Pro Bahn & Stunde</p>
            <h2 className="mt-3 font-bebas text-7xl leading-[0.9] sm:text-9xl">Preise.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {strike.prices.map((p, i) => (
              <Reveal key={p.label} delay={i * 120}>
                <Tilt className={`relative overflow-hidden rounded-3xl p-8 ${i === 0 ? "bg-[#ff5a1f] text-white" : "bg-white"}`}>
                  <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(400px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.35),transparent_60%)]" />
                  {p.note && <span className="rounded-full bg-[#0d0d0d] px-3 py-1 text-xs font-semibold text-white">{p.note}</span>}
                  <p className={`mt-6 text-sm ${i === 0 ? "text-white/80" : "text-black/55"}`}>{p.label}</p>
                  <p className="mt-2 font-bebas text-8xl leading-none">{formatCHF(p.price).replace("CHF ", "")}</p>
                  <p className={`mt-1 text-sm ${i === 0 ? "text-white/80" : "text-black/55"}`}>CHF pro Bahn & Stunde, bis 6 Personen</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-3">
            {strike.extras.map((e) => (
              <li key={e.label} className="flex justify-between gap-4 border-b border-black/10 py-4 text-sm">
                <span>{e.label}</span>
                <span className="text-right text-black/55">
                  {e.price ? `${formatCHF(e.price)} ` : ""}
                  {e.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Events: Karten stapeln sich beim Scrollen */}
      <section id="events" className="scroll-mt-28 mx-auto max-w-7xl px-5 py-24 sm:py-32">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.25em] text-[#ff5a1f]">Feiern</p>
          <h2 className="mt-3 font-bebas text-7xl leading-[0.9] sm:text-9xl">Events.</h2>
        </Reveal>
        <div className="mt-14 space-y-6">
          {strike.packages.map((p, i) => (
            <div
              key={p.id}
              className="sticky rounded-3xl border border-white/10 p-8 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] sm:p-12"
              style={{ top: `calc(var(--bar) + 6rem + ${i * 1.5}rem)`, background: i === 0 ? "#1a1a1a" : "#ff5a1f" }}
            >
              <div className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className={`font-bebas text-2xl tracking-wide ${i === 0 ? "text-[#ff5a1f]" : "text-[#0d0d0d]"}`}>0{i + 1}</p>
                  <h3 className="mt-2 font-bebas text-6xl leading-[0.9] sm:text-8xl">{p.title}</h3>
                  <p className="mt-3 text-lg font-semibold">{p.price}</p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className={`flex gap-3 border-b pb-3 ${i === 0 ? "border-white/10" : "border-black/15"}`}>
                        <span aria-hidden="true">→</span> {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:${strike.email}?subject=${encodeURIComponent(`Anfrage ${p.title}`)}`}
                    className={`mt-8 inline-block rounded-full px-6 py-3 font-semibold transition-colors ${
                      i === 0 ? "bg-[#ff5a1f] text-white hover:bg-white hover:text-[#0d0d0d]" : "bg-[#0d0d0d] text-white hover:bg-white hover:text-[#0d0d0d]"
                    }`}
                  >
                    Offerte anfragen
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bar: horizontal wischen */}
      <section id="bar" className="scroll-mt-28 border-t border-white/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.25em] text-[#ff5a1f]">Zwischen zwei Strikes</p>
            <div className="flex items-end justify-between gap-6">
              <h2 className="mt-3 font-bebas text-7xl leading-[0.9] sm:text-9xl">Bar & Snacks.</h2>
              <p className="hidden pb-3 text-sm text-white/50 sm:block">Seitlich wischen →</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
          {strike.bar.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.category }))).map((it, i) => (
            <div
              key={it.name}
              className="group flex aspect-[3/4] w-[70vw] max-w-[280px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-white/10 bg-[#161616] p-6 transition-colors hover:border-[#ff5a1f]"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-white/45">{it.cat}</span>
              <div className="flex flex-1 items-center justify-center">
                <span className="font-bebas text-[7rem] leading-none text-white/[0.06] transition-colors group-hover:text-[#ff5a1f]/30">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <p className="text-xl font-semibold leading-tight">{it.name}</p>
                <p className="mt-2 font-bebas text-3xl text-[#ff5a1f]">{formatCHF(it.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">
          <div>
            <p className="font-bebas text-5xl tracking-wide">
              Strike<span className="text-[#ff5a1f]">/</span>Arena
            </p>
            <p className="mt-3 text-white/60">{strike.address}</p>
            <p className="text-white/60">{strike.phone} · {strike.email}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="font-bebas text-2xl tracking-wide">Öffnungszeiten</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-white/70 sm:grid-cols-4">
              {strike.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-xs uppercase tracking-[0.15em] text-white/45">{h.day}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl text-xs text-white/35">Fiktiver Betrieb · Demo-Website von Lennox Studio</p>
      </footer>
    </div>
  );
}
