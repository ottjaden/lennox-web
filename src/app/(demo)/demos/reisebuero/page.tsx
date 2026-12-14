import type { Metadata } from "next";
import Image from "next/image";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import { weitblick } from "@/lib/demos/reisebuero";
import { WeitblickTrips } from "@/components/demos/WeitblickTrips";

export const metadata: Metadata = {
  title: "Weitblick Reisen – Demo (Stil Lissabon)",
  description: "Demo-Website eines Reisebüros mit grossen Fotos im Stil «Lissabon», gestaltet von Lennox Studio.",
  robots: { index: false },
};

/* Stil «Lissabon»: bildstark, warm, grosszügig. Die Fotos stehen im Mittelpunkt. */
export default function ReisebueroPage() {
  const featured = weitblick.trips.find((t) => t.id === weitblick.featuredId)!;

  return (
    <div className="min-h-screen bg-[#f5f0e8] font-sans text-[#1c2a2b]">
      {/* Hero mit Foto */}
      <section className="relative h-[calc(100svh-var(--bar))] min-h-[560px] overflow-hidden">
        <Image src={weitblick.hero} alt="Oeschinensee im Abendlicht" fill priority placeholder="blur" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,28,29,0.55)_0%,rgba(18,28,29,0)_30%,rgba(18,28,29,0)_45%,rgba(18,28,29,0.75)_100%)]" />

        <header className="absolute inset-x-0 top-0 z-10">
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 text-white">
            <a href="#" className="font-fraunces text-2xl">
              Weitblick<span className="text-[#e9a27f]">.</span>
            </a>
            <nav className="hidden gap-8 text-sm md:flex">
              <a href="#reisen" className="opacity-85 hover:opacity-100">Reisen</a>
              <a href="#monat" className="opacity-85 hover:opacity-100">Reise des Monats</a>
              <a href="#ablauf" className="opacity-85 hover:opacity-100">So arbeiten wir</a>
            </nav>
            <a href="#anfrage" className="rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur-md transition-colors hover:bg-white hover:text-[#1c2a2b]">
              Beratung
            </a>
          </div>
        </header>

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-6xl px-5 pb-14 text-white sm:pb-20">
            <p className="text-sm uppercase tracking-[0.25em] text-white/80">Reisebüro in Aarau · seit 1999</p>
            <h1 className="mt-4 max-w-3xl font-fraunces text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
              Die schönsten Orte. <em className="text-[#f2c3a6]">Persönlich geplant.</em>
            </h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#reisen" className="rounded-full bg-white px-7 py-3.5 text-center font-medium text-[#1c2a2b] hover:bg-[#f2c3a6]">
                Reisen entdecken
              </a>
              <a href="#anfrage" className="rounded-full border border-white/50 px-7 py-3.5 text-center hover:bg-white/10">
                Kostenlose Beratung
              </a>
            </div>
          </div>
        </div>
        <p className="absolute bottom-4 right-5 hidden text-xs text-white/60 sm:block">Oeschinensee, Kandersteg</p>
      </section>

      {/* Intro */}
      <section className="border-b border-[#1c2a2b]/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-3 sm:py-20">
          {[
            ["Persönlich", "Wir beraten dich bei uns in Aarau, am Telefon oder per Video. Immer dieselbe Ansprechperson."],
            ["Selbst bereist", "Jede Reise, die wir anbieten, haben wir selbst erlebt. Deshalb wissen wir, was sich lohnt."],
            ["Rundum sorglos", "Flüge, Hotels, Transfers und Ausflüge aus einer Hand. Und wir sind erreichbar, wenn du unterwegs bist."],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="font-fraunces text-2xl">{t}</h3>
              <p className="mt-3 leading-relaxed text-[#1c2a2b]/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <WeitblickTrips>
      {/* Reise des Monats */}
      <section id="monat" className="scroll-mt-10 mx-auto max-w-6xl px-5 border-t border-[#1c2a2b]/10 pt-20 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/4]">
            <Image src={featured.image} alt={featured.title} fill placeholder="blur" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#c2562f]">Reise des Monats</p>
            <h2 className="mt-3 font-fraunces text-4xl leading-tight sm:text-5xl">{featured.title}</h2>
            <p className="mt-2 text-[#1c2a2b]/60">{featured.place} · {featured.days} Tage</p>
            <p className="mt-6 leading-relaxed text-[#1c2a2b]/75">{featured.teaser}</p>
            <ul className="mt-6 space-y-2 text-[15px]">
              {featured.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-[#c2562f]">—</span> {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-6">
              <a href="#anfrage" data-trip={featured.id} className="rounded-full bg-[#1c2a2b] px-7 py-3.5 font-medium text-white hover:bg-[#c2562f]">
                Jetzt anfragen
              </a>
              <span className="font-fraunces text-xl">{featured.price}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section id="ablauf" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="text-sm uppercase tracking-[0.2em] text-[#c2562f]">So arbeiten wir</p>
        <h2 className="mt-3 font-fraunces text-4xl leading-tight sm:text-5xl">In drei Schritten zur Reise.</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3">
          {[
            ["Gespräch", "Du erzählst uns, wovon du träumst. Wir hören zu und stellen die richtigen Fragen."],
            ["Vorschlag", "Innert 48 Stunden bekommst du einen persönlichen Reisevorschlag mit Fixpreis."],
            ["Abreise", "Du packst den Koffer, wir kümmern uns um den Rest. Gute Reise!"],
          ].map(([t, d], i) => (
            <li key={t} className="border-t border-[#1c2a2b]/20 pt-6">
              <span className="font-fraunces text-4xl italic text-[#c2562f]">{i + 1}</span>
              <h3 className="mt-3 font-fraunces text-2xl">{t}</h3>
              <p className="mt-2 leading-relaxed text-[#1c2a2b]/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      </WeitblickTrips>

      <footer className="border-t border-[#1c2a2b]/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-[#1c2a2b]/65 sm:flex-row sm:justify-between">
          <p className="font-fraunces text-lg text-[#1c2a2b]">Weitblick<span className="text-[#c2562f]">.</span></p>
          <p>{weitblick.address} · {weitblick.phone}</p>
        </div>
        <p className="pb-8 text-center text-xs text-[#1c2a2b]/40">Fiktiver Betrieb · Demo-Website von Lennox Studio · Fotos: eigene Aufnahmen</p>
      </footer>
    </div>
  );
}
