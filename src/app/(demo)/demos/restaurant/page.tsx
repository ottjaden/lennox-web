import type { Metadata } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import { sole } from "@/lib/demos/restaurant";
import { SoleMenu } from "@/components/demos/SoleMenu";
import { SoleReservation } from "@/components/demos/SoleReservation";

export const metadata: Metadata = {
  title: "Trattoria Sole – Demo",
  description: "Demo-Website eines italienischen Restaurants, gestaltet von Lennox Studio.",
  robots: { index: false },
};

const nav = [
  ["#menu", "Speisekarte"],
  ["#galerie", "Galerie"],
  ["#reservation", "Reservieren"],
  ["#anfahrt", "Anfahrt"],
];

export default function SolePage() {
  return (
    <div className="min-h-screen bg-[#f6efe3] font-sans text-[#3b2a1e] [&_::selection]:bg-[#b8532b] [&_::selection]:text-white">
      {/* Nav */}
      <header className="sticky top-[var(--bar)] z-40 border-b border-[#3b2a1e]/10 bg-[#f6efe3]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-playfair text-2xl">
            Trattoria <em className="text-[#b8532b]">Sole</em>
          </a>
          <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.18em] md:flex">
            {nav.map(([h, l]) => (
              <a key={h} href={h} className="hover:text-[#b8532b]">{l}</a>
            ))}
          </nav>
          <a href="#reservation" className="rounded-full bg-[#3b2a1e] px-4 py-2 text-[13px] text-[#f6efe3] hover:bg-[#b8532b]">
            Tisch buchen
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute right-[-30%] top-[-10%] aspect-square w-[95vw] max-w-[44rem] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffd27a,#e9883e_50%,#b8532b_75%)] opacity-90 sm:right-[-8%]" />
        <svg viewBox="0 0 200 200" className="absolute right-[-30%] top-[-10%] aspect-square w-[95vw] max-w-[44rem] animate-[spin_120s_linear_infinite] text-[#b8532b]/25 sm:right-[-8%]" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1="100" y1="2" x2="100" y2="14" stroke="currentColor" strokeWidth="1.2" transform={`rotate(${i * 15} 100 100)`} />
          ))}
        </svg>
        <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-28 sm:pt-36 sm:pb-40">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8532b]">Aarau · seit 1998</p>
          <h1 className="mt-6 font-playfair text-[3.6rem] leading-[0.95] sm:text-8xl lg:text-9xl">
            Trattoria
            <br />
            <em className="text-[#b8532b]">Sole</em>
          </h1>
          <p className="mt-6 max-w-md font-playfair text-xl italic text-[#3b2a1e]/80 sm:text-2xl">{sole.tagline}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#reservation" className="rounded-full bg-[#3b2a1e] px-7 py-4 text-center text-[15px] text-[#f6efe3] hover:bg-[#b8532b]">
              Tisch reservieren
            </a>
            <a href="#menu" className="rounded-full border border-[#3b2a1e]/30 bg-[#f6efe3]/70 px-7 py-4 text-center text-[15px] backdrop-blur hover:border-[#3b2a1e]">
              Speisekarte ansehen
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="border-y border-[#3b2a1e]/10 bg-[#efe4d2]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <h2 className="font-playfair text-4xl leading-tight sm:text-5xl">
            Benvenuti a <em className="text-[#b8532b]">casa nostra.</em>
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-[#3b2a1e]/80">{sole.intro}</p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#3b2a1e]/15 pt-8 text-center">
              {[["25+", "Jahre"], ["100%", "Hausgemacht"], ["80", "Weine"]].map(([v, l]) => (
                <div key={l}>
                  <p className="font-playfair text-3xl text-[#b8532b] sm:text-4xl">{v}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/60">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-28 mx-auto max-w-4xl px-5 py-20 sm:py-28">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8532b]">La nostra cucina</p>
          <h2 className="mt-3 font-playfair text-5xl sm:text-6xl">Speisekarte</h2>
          <Ornament />
        </div>
        <SoleMenu menu={sole.menu} />
        <p className="mt-10 text-center text-sm text-[#3b2a1e]/60">Alle Preise in CHF inkl. MWST. Glutenfreie Pasta auf Anfrage.</p>
      </section>

      {/* Gallery */}
      <section id="galerie" className="scroll-mt-28 bg-[#2b1d14] py-20 text-[#f6efe3] sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-playfair text-5xl sm:text-6xl">
            Momenti <em className="text-[#e9883e]">da Sole</em>
          </h2>
          <div className="mt-12 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-3">
            {sole.gallery.map((g, i) => (
              <figure
                key={g.label}
                className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "row-span-2" : ""} ${i === 4 ? "md:col-span-2" : ""}`}
                style={{ background: `linear-gradient(140deg, ${g.from}, ${g.to})` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.25),transparent_55%)] transition-transform duration-700 group-hover:scale-125" />
                <figcaption className="absolute bottom-3 left-4 font-playfair text-lg italic">{g.label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#f6efe3]/50">Platzhalter. Hier kommen eure eigenen Fotos hin.</p>
        </div>
      </section>

      {/* Reservation + Hours */}
      <section id="reservation" className="scroll-mt-28 mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#b8532b]">Prenotazione</p>
          <h2 className="mt-3 font-playfair text-5xl sm:text-6xl">Tisch reservieren</h2>
          <p className="mt-4 max-w-md text-[#3b2a1e]/70">Für Gruppen ab 10 Personen rufe uns bitte direkt an.</p>
          <SoleReservation />
        </div>
        <aside className="h-fit rounded-3xl bg-[#3b2a1e] p-8 text-[#f6efe3] sm:p-10">
          <h3 className="font-playfair text-3xl">Öffnungszeiten</h3>
          <dl className="mt-6 space-y-4">
            {sole.hours.map((h) => (
              <div key={h.day} className="border-b border-[#f6efe3]/15 pb-4">
                <dt className="text-sm uppercase tracking-[0.15em] text-[#e9883e]">{h.day}</dt>
                <dd className="mt-1 text-[15px]">{h.time}</dd>
              </div>
            ))}
          </dl>
          <a href={`tel:${sole.phone.replace(/\s/g, "")}`} className="mt-8 block rounded-full border border-[#f6efe3]/30 py-3 text-center hover:bg-[#f6efe3] hover:text-[#3b2a1e]">
            ☎ {sole.phone}
          </a>
        </aside>
      </section>

      {/* Anfahrt */}
      <section id="anfahrt" className="scroll-mt-28 border-t border-[#3b2a1e]/10 bg-[#efe4d2]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-playfair text-5xl">Anfahrt</h2>
            <p className="mt-6 text-lg leading-relaxed">
              {sole.address.street}
              <br />
              {sole.address.city}
            </p>
            <ul className="mt-6 space-y-2 text-[#3b2a1e]/75">
              <li>🚆 5 Gehminuten vom Bahnhof Aarau</li>
              <li>🅿️ Parkhaus Färberplatz in 2 Minuten</li>
              <li>♿ Rollstuhlgängig</li>
            </ul>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sole.address.street}, ${sole.address.city}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-[#3b2a1e] px-6 py-3.5 text-[#f6efe3] hover:bg-[#b8532b]"
            >
              In Google Maps öffnen
            </a>
          </div>
          <MapIllustration />
        </div>
      </section>

      <footer className="bg-[#2b1d14] px-5 py-12 text-center text-sm text-[#f6efe3]/70">
        <p className="font-playfair text-3xl text-[#f6efe3]">
          Trattoria <em className="text-[#e9883e]">Sole</em>
        </p>
        <p className="mt-4">{sole.address.street} · {sole.address.city} · {sole.phone} · {sole.email}</p>
        <p className="mt-6 text-xs text-[#f6efe3]/40">Fiktiver Betrieb · Demo-Website von Lennox Studio</p>
      </footer>
    </div>
  );
}

function Ornament() {
  return (
    <svg viewBox="0 0 120 16" className="mx-auto mt-5 h-4 w-28 text-[#b8532b]" aria-hidden="true">
      <path d="M0 8h48M72 8h48" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="8" r="5" fill="none" stroke="currentColor" />
      <circle cx="60" cy="8" r="1.8" fill="currentColor" />
    </svg>
  );
}

function MapIllustration() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#3b2a1e]/15 bg-[#e8dcc6]">
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-10 220 C 80 200, 140 260, 230 230 S 360 190, 420 210" stroke="#9fc1c9" strokeWidth="26" fill="none" />
        <g stroke="#f6efe3" strokeLinecap="round" fill="none">
          <path d="M0 90h400M0 160h400M90 0v300M210 0v300M320 0v300" strokeWidth="10" />
          <path d="M0 40 L400 130M140 0 L260 300" strokeWidth="6" />
        </g>
        <rect x="230" y="100" width="70" height="44" rx="4" fill="#c9b994" />
        <rect x="104" y="20" width="90" height="56" rx="4" fill="#b9c48f" />
        <text x="116" y="52" fontSize="11" fill="#3b2a1e" opacity=".6">Bahnhof</text>
        <text x="20" y="250" fontSize="11" fill="#3b2a1e" opacity=".5" fontStyle="italic">Aare</text>
      </svg>
      <div className="absolute left-[52%] top-[44%] -translate-x-1/2 -translate-y-full">
        <div className="animate-bounce">
          <svg viewBox="0 0 40 52" className="h-12 w-10 drop-shadow-lg">
            <path d="M20 0C9 0 0 9 0 20c0 15 20 32 20 32s20-17 20-32C40 9 31 0 20 0z" fill="#b8532b" />
            <circle cx="20" cy="19" r="7" fill="#f6efe3" />
          </svg>
        </div>
      </div>
      <span className="absolute left-[52%] top-[46%] -translate-x-1/2 rounded-full bg-[#3b2a1e] px-3 py-1 font-playfair text-sm italic text-[#f6efe3]">Sole</span>
    </div>
  );
}
