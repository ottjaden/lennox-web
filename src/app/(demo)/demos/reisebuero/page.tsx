import type { Metadata } from "next";
import Image from "next/image";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import { weitblick } from "@/lib/demos/reisebuero";
import { WeitblickTrips } from "@/components/demos/WeitblickTrips";
import { LoopVideo, Parallax, WeitblickIntro, WordReveal } from "@/components/demos/WeitblickFx";

export const metadata: Metadata = {
  title: "Weitblick Reisen – Demo (Stil Lissabon)",
  description: "Demo-Website eines Reisebüros mit Video-Intro und Vollbild-Fotos im Stil «Lissabon», gestaltet von Lennox Studio.",
  robots: { index: false },
};

/* Stil «Lissabon»: filmisch und bildstark. Video-Intro, Vollbild-Fotos, grosse, leichte Schrift. */
export default function ReisebueroPage() {
  const featured = weitblick.trips.find((t) => t.id === weitblick.featuredId)!;
  const gallery = [weitblick.hero, ...weitblick.trips.map((t) => t.image)];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4efe7] font-sans text-[#14201f]">
      <WeitblickIntro
        video={weitblick.intro.video}
        videoSmall={weitblick.intro.videoSmall}
        poster={weitblick.intro.poster.src}
        caption="Sonnenuntergang auf Kauai"
      />

      {/* Kopfzeile: schwebende Glas-Leiste, auf Fotos und hellen Flächen gut lesbar */}
      <header className="wb-fade fixed inset-x-0 top-[calc(var(--bar)+0.75rem)] z-40 px-3 sm:px-6" style={{ transitionDelay: "900ms" }}>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/15 bg-[#0e1615]/55 pl-5 pr-2 text-white shadow-[0_12px_40px_-18px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:pl-7">
          <a href="#" className="font-fraunces text-xl font-light tracking-[-0.02em]">
            Weitblick<span className="text-[#f0a37c]">.</span>
          </a>
          <nav className="hidden gap-9 text-sm text-white/80 md:flex">
            <a href="#reisen" className="hover:text-white">Reisen</a>
            <a href="#monat" className="hover:text-white">Reise des Monats</a>
            <a href="#ablauf" className="hover:text-white">So arbeiten wir</a>
          </nav>
          <a href="#anfrage" className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#14201f] transition-colors hover:bg-[#f0a37c]">
            Anfragen
          </a>
        </div>
      </header>

      {/* Hero: Foto im Vollbild */}
      <section className="relative h-[calc(100svh-var(--bar))] min-h-[600px] overflow-hidden bg-[#0e1615]">
        <Parallax className="absolute inset-0">
          <div className="wb-zoom absolute inset-0">
            <Image src={weitblick.hero} alt="Strand und Palmen auf Kauai, von oben" fill priority placeholder="blur" sizes="100vw" className="object-cover" />
          </div>
        </Parallax>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,15,0.35)_0%,rgba(10,16,15,0)_25%,rgba(10,16,15,0)_45%,rgba(10,16,15,0.7)_100%)]" />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 text-white sm:px-10 sm:pb-10">
          <div className="flex items-end justify-between gap-6 text-xs uppercase tracking-[0.3em] text-white/80">
            <p className="wb-fade" style={{ transitionDelay: "700ms" }}>Reisebüro in Aarau · seit 1999</p>
            <p className="wb-fade hidden sm:block" style={{ transitionDelay: "800ms" }}>{weitblick.heroCaption}</p>
          </div>
          <h1 className="mt-2 overflow-hidden font-fraunces text-[23vw] leading-[0.86] font-light tracking-[-0.055em] sm:text-[24vw]">
            <span className="wb-rise block pb-[0.06em]" style={{ transitionDelay: "300ms" }}>Weitblick</span>
          </h1>
          <div className="mt-4 flex flex-col justify-between gap-6 border-t border-white/30 pt-5 sm:flex-row sm:items-center">
            <p className="wb-fade max-w-md text-lg leading-snug sm:text-xl" style={{ transitionDelay: "950ms" }}>
              Die schönsten Orte der Welt. <em className="font-fraunces text-[#f6c3a5]">Persönlich geplant.</em>
            </p>
            <a href="#intro" className="wb-fade group flex items-center gap-3 text-sm" style={{ transitionDelay: "1100ms" }}>
              Entdecken
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition-colors group-hover:bg-white group-hover:text-[#14201f]">
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section id="intro" className="px-5 py-28 sm:px-10 sm:py-44">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c2562f]">Über uns</p>
        <WordReveal
          className="mt-8 max-w-6xl font-fraunces text-4xl leading-[1.08] font-light tracking-[-0.025em] sm:text-6xl lg:text-7xl"
          text="Seit über 25 Jahren planen wir Reisen, die man nicht vergisst. Jedes Ziel haben wir selbst bereist, jedes Hotel persönlich geprüft. Du träumst, wir kümmern uns um den Rest."
        />
        <dl className="mt-20 grid gap-10 border-t border-[#14201f]/15 pt-10 sm:grid-cols-3">
          {[
            ["25+", "Jahre Erfahrung"],
            ["48 h", "bis zu deinem persönlichen Vorschlag"],
            ["100 %", "selbst bereist"],
          ].map(([v, l]) => (
            <div key={l}>
              <dt className="font-fraunces text-6xl font-light tracking-[-0.04em] sm:text-7xl">{v}</dt>
              <dd className="mt-2 text-[#14201f]/60">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WeitblickTrips>
        {/* Reise des Monats: mit dem Video im Hintergrund */}
        <section id="monat" className="relative scroll-mt-[var(--bar)] overflow-hidden bg-[#0e1615] text-white">
          <LoopVideo
            src={weitblick.intro.video}
            srcSmall={weitblick.intro.videoSmall}
            poster={weitblick.intro.poster.src}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,16,15,0.8)_0%,rgba(10,16,15,0.35)_60%,rgba(10,16,15,0.15)_100%)]" />
          <div className="relative grid min-h-[calc(100svh-var(--bar))] items-end gap-12 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#f0a37c]">Reise des Monats</p>
              <h2 className="mt-5 font-fraunces text-6xl leading-[0.9] font-light tracking-[-0.04em] sm:text-8xl lg:text-9xl">
                Kauai,
                <br />
                <em className="text-[#f6c3a5]">die Garteninsel.</em>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/80">{featured.teaser}</p>
            </div>
            <div className="rounded-[2rem] border border-white/20 bg-white/10 p-7 backdrop-blur-xl sm:p-9">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">{featured.place} · {featured.days} Tage</p>
              <ul className="mt-5 divide-y divide-white/15">
                {featured.highlights.map((h) => (
                  <li key={h} className="py-3 text-[15px]">{h}</li>
                ))}
              </ul>
              <div className="mt-7 flex items-center justify-between gap-4">
                <span className="font-fraunces text-3xl font-light">{featured.price}</span>
                <a href="#anfrage" data-trip={featured.id} className="rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#14201f] transition-colors hover:bg-[#f0a37c]">
                  Jetzt anfragen
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Momente: endloses Fotoband */}
        <section className="overflow-hidden py-24 sm:py-36">
          <div className="flex items-end justify-between gap-6 px-5 sm:px-10">
            <h2 className="font-fraunces text-5xl leading-[0.95] font-light tracking-[-0.03em] sm:text-7xl">
              Momente <em className="text-[#c2562f]">unterwegs.</em>
            </h2>
            <p className="hidden max-w-xs text-[#14201f]/60 sm:block">Alle Fotos stammen von unseren eigenen Reisen.</p>
          </div>
          <div className="mt-14 flex w-max gap-4 animate-[marquee_60s_linear_infinite] hover:[animation-play-state:paused] sm:gap-6">
            {[...gallery, ...gallery].map((img, i) => (
              <div key={i} className="relative h-[46vh] max-h-[460px] min-h-[280px] w-[70vw] max-w-[620px] shrink-0 overflow-hidden rounded-[1.5rem] sm:w-[42vw]">
                <Image src={img} alt="" fill placeholder="blur" sizes="(min-width: 640px) 42vw, 70vw" className="object-cover transition-transform duration-[1500ms] ease-out hover:scale-105" />
              </div>
            ))}
          </div>
        </section>

        {/* Ablauf */}
        <section id="ablauf" className="scroll-mt-[var(--bar)] border-t border-[#14201f]/10 px-5 py-24 sm:px-10 sm:py-36">
          <h2 className="font-fraunces text-5xl leading-[0.95] font-light tracking-[-0.03em] sm:text-7xl">
            In drei Schritten <em className="text-[#c2562f]">zur Reise.</em>
          </h2>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-[#14201f]/10 sm:grid-cols-3">
            {[
              ["Gespräch", "Du erzählst uns, wovon du träumst. Wir hören zu und stellen die richtigen Fragen."],
              ["Vorschlag", "Innert 48 Stunden bekommst du einen persönlichen Reisevorschlag mit Fixpreis."],
              ["Abreise", "Du packst den Koffer, wir kümmern uns um den Rest. Gute Reise!"],
            ].map(([t, d], i) => (
              <li key={t} className="bg-[#f4efe7] p-8 sm:p-10">
                <span className="font-fraunces text-7xl font-light text-[#c2562f]">{i + 1}</span>
                <h3 className="mt-8 font-fraunces text-3xl font-light">{t}</h3>
                <p className="mt-3 leading-relaxed text-[#14201f]/65">{d}</p>
              </li>
            ))}
          </ol>
        </section>
      </WeitblickTrips>

      <footer className="bg-[#0e1615] px-5 pb-10 text-white sm:px-10">
        <div className="flex flex-col gap-6 border-t border-white/15 pt-10 text-sm text-white/55 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-fraunces text-6xl font-light tracking-[-0.04em] text-white sm:text-8xl">
            Weitblick<span className="text-[#f0a37c]">.</span>
          </p>
          <div className="sm:text-right">
            <p>{weitblick.address}</p>
            <p>{weitblick.phone} · {weitblick.email}</p>
          </div>
        </div>
        <p className="mt-10 text-xs text-white/35">Fiktiver Betrieb · Demo-Website von Lennox Studio · Fotos und Video: eigene Aufnahmen</p>
      </footer>
    </div>
  );
}
