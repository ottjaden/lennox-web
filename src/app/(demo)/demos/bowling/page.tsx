import type { Metadata } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/space-grotesk";
import { strike } from "@/lib/demos/bowling";
import { formatCHF } from "@/lib/site";
import { StrikeBooking } from "@/components/demos/StrikeBooking";

export const metadata: Metadata = {
  title: "Strike Arena – Demo",
  description: "Demo-Website eines Bowlingcenters mit Bahnreservation, gestaltet von Lennox Studio.",
  robots: { index: false },
};

const pink = "#ff2bd6";
const cyan = "#22e6ff";

export default function BowlingPage() {
  return (
    <div className="min-h-screen bg-[#07040f] font-grotesk text-white [&_::selection]:bg-[#ff2bd6]">
      {/* Nav */}
      <header className="sticky top-[var(--bar)] z-40 border-b border-white/10 bg-[#07040f]/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-bebas text-3xl tracking-wider text-[#22e6ff] [text-shadow:0_0_10px_#22e6ff]">
            Strike<span className="text-[#ff2bd6] [text-shadow:0_0_10px_#ff2bd6]">Arena</span>
          </a>
          <nav className="hidden gap-7 text-sm uppercase tracking-[0.15em] text-white/70 md:flex">
            <a href="#preise" className="hover:text-white">Preise</a>
            <a href="#events" className="hover:text-white">Events</a>
            <a href="#bar" className="hover:text-white">Bar</a>
          </nav>
          <a href="#buchen" className="rounded-md border border-[#ff2bd6] px-4 py-2 font-bebas text-lg tracking-wider text-[#ff2bd6] shadow-[0_0_16px_#ff2bd655] hover:bg-[#ff2bd6] hover:text-[#07040f]">
            Bahn buchen
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,#ff2bd650,transparent_55%),radial-gradient(ellipse_at_85%_0%,#22e6ff35,transparent_45%),radial-gradient(ellipse_at_0%_30%,#7b2bff30,transparent_45%)]" />
        <Lanes />
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-40 text-center sm:pt-28 sm:pb-56">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#22e6ff]/40 bg-[#22e6ff]/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-[#22e6ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22e6ff] animate-pulse-glow" /> Heute geöffnet bis 23:00
          </p>
          <h1 className="mt-8 font-bebas text-[5.5rem] leading-[0.82] tracking-wide text-[#ff2bd6] [text-shadow:0_0_20px_#ff2bd6,0_0_60px_#ff2bd680] sm:text-[10rem] lg:text-[13rem]">
            Strike
            <br />
            <span className="text-white [text-shadow:0_0_20px_#22e6ff,0_0_60px_#22e6ff90]">Arena</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/75">
            {strike.lanes} Bahnen, Schwarzlicht, Cocktails und Burger. Badens Spot für Bowling mit Freunden, Familie und Team.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#buchen" className="rounded-lg bg-[#ff2bd6] px-8 py-4 font-bebas text-2xl tracking-wider text-[#07040f] shadow-[0_0_30px_#ff2bd6aa] hover:bg-white">
              Jetzt Bahn reservieren
            </a>
            <a href="#events" className="rounded-lg border border-white/25 px-8 py-4 font-bebas text-2xl tracking-wider hover:border-[#22e6ff] hover:text-[#22e6ff]">
              Geburtstag & Events
            </a>
          </div>
        </div>
      </section>

      {/* Stats ticker */}
      <div className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-white/10 px-5 sm:grid-cols-4 sm:divide-x">
          {[["12", "Bahnen"], ["6", "Personen / Bahn"], ["120", "Plätze Event"], ["7", "Tage offen"]].map(([v, l]) => (
            <div key={l} className="py-6 text-center">
              <p className="font-bebas text-5xl text-[#22e6ff] [text-shadow:0_0_12px_#22e6ff80]">{v}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/55">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking */}
      <section id="buchen" className="scroll-mt-28 mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <Heading kicker="Online reservieren" color={pink}>Bahn buchen</Heading>
        <StrikeBooking />
      </section>

      {/* Preise */}
      <section id="preise" className="scroll-mt-28 border-t border-white/10 bg-[linear-gradient(180deg,#0d0820,#07040f)]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Heading kicker="Pro Bahn & Stunde" color={cyan}>Preise</Heading>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {strike.prices.map((p, i) => (
              <div
                key={p.label}
                className={`relative rounded-2xl border p-7 ${i === 0 ? "border-[#22e6ff] shadow-[0_0_30px_#22e6ff40]" : "border-white/15"}`}
              >
                {p.note && (
                  <span className="absolute -top-3 left-6 rounded bg-[#22e6ff] px-2 py-0.5 font-bebas text-sm tracking-wider text-[#07040f]">{p.note}</span>
                )}
                <p className="text-sm uppercase tracking-[0.15em] text-white/60">{p.label}</p>
                <p className="mt-4 font-bebas text-6xl tracking-wide">{formatCHF(p.price)}</p>
                <p className="text-sm text-white/50">pro Bahn / Stunde, bis 6 Personen</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 px-6">
            {strike.extras.map((e) => (
              <li key={e.label} className="flex items-center justify-between gap-4 py-4">
                <span>{e.label}</span>
                <span className="text-right text-sm text-white/60">
                  {e.price ? <strong className="mr-1 text-white">{formatCHF(e.price)}</strong> : null}
                  {e.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="scroll-mt-28 mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <Heading kicker="Feiern wie die Profis" color={pink}>Events</Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {strike.packages.map((p) => (
            <div key={p.id} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[80px]" style={{ background: `${p.color}55` }} />
              <p className="relative text-5xl">{p.id === "kids" ? "🎂" : "🏆"}</p>
              <h3 className="relative mt-5 font-bebas text-5xl tracking-wide" style={{ color: p.color, textShadow: `0 0 18px ${p.color}90` }}>
                {p.title}
              </h3>
              <p className="relative mt-1 font-semibold">{p.price}</p>
              <ul className="relative mt-6 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-white/80">
                    <span style={{ color: p.color }}>▸</span> {it}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${strike.email}?subject=${encodeURIComponent(`Anfrage ${p.title}`)}`}
                className="relative mt-8 inline-block rounded-lg border px-6 py-3 font-bebas text-xl tracking-wider transition-colors hover:bg-white/5"
                style={{ borderColor: p.color, color: p.color }}
              >
                Offerte anfragen
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Bar */}
      <section id="bar" className="scroll-mt-28 border-t border-white/10 bg-[radial-gradient(ellipse_at_top,#7b2bff25,transparent_60%)]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Heading kicker="Zwischen zwei Strikes" color={cyan}>Bar & Snacks</Heading>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {strike.bar.map((c) => (
              <div key={c.category}>
                <h3 className="font-bebas text-3xl tracking-wider text-[#22e6ff]">{c.category}</h3>
                <ul className="mt-4 space-y-4">
                  {c.items.map((i) => (
                    <li key={i.name} className="flex items-baseline gap-3">
                      <span>{i.name}</span>
                      <span className="flex-1 border-b border-dashed border-white/20" />
                      <span className="font-semibold text-[#ff2bd6]">{formatCHF(i.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
          <div>
            <p className="font-bebas text-4xl tracking-wider text-[#22e6ff]">Strike<span className="text-[#ff2bd6]">Arena</span></p>
            <p className="mt-3 text-white/60">{strike.address}</p>
            <p className="text-white/60">{strike.phone} · {strike.email}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="font-bebas text-2xl tracking-wider">Öffnungszeiten</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-white/70 sm:grid-cols-4">
              {strike.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-xs uppercase tracking-[0.15em] text-white/45">{h.day}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-6xl text-xs text-white/35">Fiktiver Betrieb · Demo-Website von Lennox Studio</p>
      </footer>
    </div>
  );
}

function Heading({ kicker, color, children }: { kicker: string; color: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em]" style={{ color }}>{kicker}</p>
      <h2 className="mt-2 font-bebas text-6xl tracking-wide sm:text-8xl">{children}</h2>
    </div>
  );
}

function Lanes() {
  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[55%] w-full" aria-hidden="true">
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07040f" stopOpacity="1" />
          <stop offset=".5" stopColor="#07040f" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={400 + i * 30} y1="0" x2={400 + i * 220} y2="400" stroke={i % 2 ? "#22e6ff" : "#ff2bd6"} strokeWidth="1.5" opacity=".6" />
      ))}
      {[80, 160, 260, 380].map((y, i) => (
        <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#7b2bff" strokeWidth={0.6 + i * 0.4} opacity=".35" />
      ))}
      <rect width="800" height="400" fill="url(#fade)" />
    </svg>
  );
}
