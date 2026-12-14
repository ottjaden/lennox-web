import type { Metadata } from "next";
import "@fontsource-variable/playfair-display";
import { sole } from "@/lib/demos/restaurant";
import { formatCHF } from "@/lib/site";
import { SoleReservation } from "@/components/demos/SoleReservation";

export const metadata: Metadata = {
  title: "Trattoria Sole – Demo (Stil Oslo)",
  description: "Demo-Website eines italienischen Restaurants im schlichten Stil «Oslo», gestaltet von Lennox Studio.",
  robots: { index: false },
};

/* Stil «Oslo»: schlicht, klar, viel Weissraum. Eine Schrift für Titel, eine für Text, eine Akzentfarbe. */
const nav = [
  ["#menu", "Speisekarte"],
  ["#zeiten", "Öffnungszeiten"],
  ["#reservation", "Reservieren"],
  ["#anfahrt", "Anfahrt"],
];

export default function SolePage() {
  return (
    <div className="min-h-screen bg-[#fcfbf8] font-sans text-[#22201c]">
      <header className="sticky top-[var(--bar)] z-40 border-b border-[#22201c]/10 bg-[#fcfbf8]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <a href="#top" className="font-playfair text-xl">Trattoria Sole</a>
          <nav className="hidden gap-7 text-sm text-[#22201c]/70 md:flex">
            {nav.map(([h, l]) => (
              <a key={h} href={h} className="hover:text-[#22201c]">{l}</a>
            ))}
          </nav>
          <a href="#reservation" className="text-sm font-medium text-[#8c3b25] underline underline-offset-4 md:hidden">Reservieren</a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5">
        {/* Hero */}
        <section id="top" className="py-20 sm:py-32">
          <p className="text-sm text-[#22201c]/60">Italienisches Restaurant in Aarau · seit 1998</p>
          <h1 className="mt-4 font-playfair text-5xl leading-[1.05] sm:text-7xl">
            Trattoria Sole
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#22201c]/75">{sole.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#reservation" className="rounded-md bg-[#22201c] px-6 py-3.5 text-center text-[15px] text-white hover:bg-[#8c3b25]">
              Tisch reservieren
            </a>
            <a href="#menu" className="rounded-md border border-[#22201c]/20 px-6 py-3.5 text-center text-[15px] hover:border-[#22201c]">
              Speisekarte
            </a>
          </div>
          <dl className="mt-16 grid gap-6 border-t border-[#22201c]/10 pt-8 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-[#22201c]/50">Adresse</dt>
              <dd className="mt-1">{sole.address.street}, {sole.address.city}</dd>
            </div>
            <div>
              <dt className="text-[#22201c]/50">Telefon</dt>
              <dd className="mt-1"><a href={`tel:${sole.phone.replace(/\s/g, "")}`} className="hover:underline">{sole.phone}</a></dd>
            </div>
            <div>
              <dt className="text-[#22201c]/50">Heute</dt>
              <dd className="mt-1">11:30 – 14:00 · 17:30 – 23:00</dd>
            </div>
          </dl>
        </section>

        {/* Speisekarte */}
        <section id="menu" className="scroll-mt-28 border-t border-[#22201c]/10 py-20 sm:py-28">
          <h2 className="font-playfair text-4xl sm:text-5xl">Speisekarte</h2>
          <div className="mt-12 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {sole.menu.map((cat) => (
              <div key={cat.category}>
                <h3 className="border-b border-[#22201c]/15 pb-3 text-sm font-medium uppercase tracking-[0.12em] text-[#8c3b25]">{cat.category}</h3>
                <ul className="mt-5 space-y-5">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex justify-between gap-6">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="mt-0.5 text-sm text-[#22201c]/60">{item.desc}</p>
                      </div>
                      <p className="shrink-0 tabular-nums">{formatCHF(item.price)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm text-[#22201c]/50">Alle Preise in CHF inkl. MWST. Glutenfreie Pasta auf Anfrage.</p>
        </section>

        {/* Öffnungszeiten */}
        <section id="zeiten" className="scroll-mt-28 border-t border-[#22201c]/10 py-20 sm:py-28">
          <h2 className="font-playfair text-4xl sm:text-5xl">Öffnungszeiten</h2>
          <dl className="mt-10 max-w-lg">
            {sole.hours.map((h) => (
              <div key={h.day} className="flex justify-between gap-6 border-b border-[#22201c]/10 py-4">
                <dt>{h.day}</dt>
                <dd className="text-right text-[#22201c]/70">{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Reservation */}
        <section id="reservation" className="scroll-mt-28 border-t border-[#22201c]/10 py-20 sm:py-28">
          <h2 className="font-playfair text-4xl sm:text-5xl">Tisch reservieren</h2>
          <p className="mt-4 text-[#22201c]/65">Für Gruppen ab 10 Personen rufe uns bitte direkt an: {sole.phone}</p>
          <div className="max-w-2xl">
            <SoleReservation />
          </div>
        </section>

        {/* Anfahrt */}
        <section id="anfahrt" className="scroll-mt-28 border-t border-[#22201c]/10 py-20 sm:py-28">
          <h2 className="font-playfair text-4xl sm:text-5xl">Anfahrt</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-lg leading-relaxed">
                {sole.address.street}
                <br />
                {sole.address.city}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sole.address.street}, ${sole.address.city}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[#8c3b25] underline underline-offset-4"
              >
                In Google Maps öffnen →
              </a>
            </div>
            <ul className="space-y-3 text-[#22201c]/75">
              <li>5 Gehminuten vom Bahnhof Aarau</li>
              <li>Parkhaus Färberplatz in 2 Minuten</li>
              <li>Rollstuhlgängig</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#22201c]/10">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-10 text-sm text-[#22201c]/60 sm:flex-row sm:justify-between">
          <p>Trattoria Sole · {sole.address.street} · {sole.address.city}</p>
          <p>{sole.email}</p>
        </div>
        <p className="pb-8 text-center text-xs text-[#22201c]/35">Fiktiver Betrieb · Demo-Website von Lennox Studio</p>
      </footer>
    </div>
  );
}
