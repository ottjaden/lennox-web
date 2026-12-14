"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { weitblick, type Trip } from "@/lib/demos/reisebuero";

const trips = weitblick.trips as readonly Trip[];

/**
 * Destinationen als Vollbild-Fotos, die sich beim Scrollen übereinander schieben,
 * dazu Detail-Ansicht und Anfrageformular.
 */
export function WeitblickTrips({ children }: { children?: React.ReactNode }) {
  const [detail, setDetail] = useState<Trip | null>(null);
  const [selected, setSelected] = useState("");

  const askFor = (id: string) => {
    setSelected(id);
    setDetail(null);
    document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });
  };

  // Buttons ausserhalb dieser Komponente (z.B. «Reise des Monats») mit data-trip
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-trip]");
      if (!el) return;
      e.preventDefault();
      askFor(el.dataset.trip!);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!detail) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDetail(null);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [detail]);

  return (
    <>
      <section id="reisen" className="scroll-mt-[var(--bar)] bg-[#0e1615] text-white">
        <div className="px-5 pt-24 pb-16 sm:px-10 sm:pt-36 sm:pb-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-fraunces text-5xl leading-[0.95] font-light tracking-[-0.03em] sm:text-8xl">
              Fünf Orte,
              <br />
              <em className="text-[#f0a37c]">die wir lieben.</em>
            </h2>
            <p className="max-w-sm leading-relaxed text-white/60">
              Jede dieser Reisen haben wir selbst erlebt. Scroll weiter und lass dich treiben.
            </p>
          </div>
        </div>
        <TripStack onDetail={setDetail} />
      </section>

      {children}

      {/* Anfrage */}
      <section id="anfrage" className="scroll-mt-[var(--bar)] bg-[#0e1615] text-[#f4efe7]">
        <div className="grid gap-14 px-5 py-24 sm:px-10 sm:py-36 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#f0a37c]">Reise anfragen</p>
            <h2 className="mt-5 font-fraunces text-5xl leading-[0.95] font-light tracking-[-0.03em] sm:text-7xl">
              Erzähl uns von <em className="text-[#f0a37c]">deiner</em> Traumreise.
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-white/60">
              Wir melden uns innert 24 Stunden mit einem persönlichen Vorschlag. Die Beratung ist kostenlos und unverbindlich.
            </p>
            <dl className="mt-12 grid max-w-md gap-6 border-t border-white/15 pt-8 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-white/45">Besuch</dt>
                <dd className="mt-1">{weitblick.address}</dd>
              </div>
              <div>
                <dt className="text-white/45">Kontakt</dt>
                <dd className="mt-1">{weitblick.phone}<br />{weitblick.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-white/45">Öffnungszeiten</dt>
                <dd className="mt-1">{weitblick.hours}</dd>
              </div>
            </dl>
          </div>
          <InquiryForm selected={selected} setSelected={setSelected} />
        </div>
      </section>

      {detail && <TripDetail trip={detail} onClose={() => setDetail(null)} onAsk={() => askFor(detail.id)} />}
    </>
  );
}

/** Vollbild-Karten, die beim Scrollen übereinander gleiten. Die vordere drückt die hintere leicht zurück. */
function TripStack({ onDetail }: { onDetail: (t: Trip) => void }) {
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      cards.current.forEach((_, i) => {
        const inner = inners.current[i];
        const next = cards.current[i + 1];
        if (!inner) return;
        const p = next ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh)) : 0;
        inner.style.transform = `scale(${1 - p * 0.12})`;
        inner.style.filter = `brightness(${1 - p * 0.55})`;
        inner.style.borderRadius = `${p * 28}px`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div>
      {trips.map((t, i) => (
        <div
          key={t.id}
          ref={(el) => {
            cards.current[i] = el;
          }}
          className="sticky top-[var(--bar)] h-[calc(100svh-var(--bar))] min-h-[560px] overflow-hidden"
        >
          <div
            ref={(el) => {
              inners.current[i] = el;
            }}
            className="relative h-full w-full origin-top overflow-hidden will-change-transform"
          >
            <Image src={t.image} alt={t.title} fill placeholder="blur" sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,15,0.45)_0%,rgba(10,16,15,0)_28%,rgba(10,16,15,0)_50%,rgba(10,16,15,0.8)_100%)]" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-24 text-white sm:px-10 sm:pt-28">
              <span className="font-fraunces text-lg font-light">
                {String(i + 1).padStart(2, "0")} <span className="text-white/50">/ {String(trips.length).padStart(2, "0")}</span>
              </span>
              <div className="flex flex-wrap justify-end gap-2">
                {t.categories.map((c) => (
                  <span key={c} className="rounded-full border border-white/35 px-3 py-1 text-xs backdrop-blur-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 px-5 pb-10 text-white sm:px-10 sm:pb-14">
              <p className="text-xs uppercase tracking-[0.3em] text-white/75">{t.place}</p>
              <h3 className="mt-3 max-w-5xl font-fraunces text-5xl leading-[0.92] font-light tracking-[-0.03em] text-balance sm:text-8xl lg:text-[8.5rem]">
                {t.title}
              </h3>
              <div className="mt-8 flex flex-col gap-5 border-t border-white/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-white/85">
                  {t.days} Tage <span className="mx-2 text-white/40">·</span> {t.price}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => onDetail(t)}
                    className="flex-1 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#14201f] transition-colors hover:bg-[#f0a37c] sm:flex-none"
                  >
                    Details ansehen
                  </button>
                  <a
                    href="#anfrage"
                    data-trip={t.id}
                    className="flex-1 rounded-full border border-white/50 px-6 py-3.5 text-center text-sm backdrop-blur-md transition-colors hover:bg-white/15 sm:flex-none"
                  >
                    Anfragen
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TripDetail({ trip, onClose, onAsk }: { trip: Trip; onClose: () => void; onAsk: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={trip.title}>
      <div className="absolute inset-0 bg-[#0e1615]/80 backdrop-blur-md animate-fade" onClick={onClose} />
      <div className="relative grid max-h-[94svh] w-full max-w-6xl overflow-y-auto rounded-t-[2rem] bg-[#f4efe7] text-[#14201f] sm:rounded-[2rem] md:grid-cols-[1.15fr_1fr] md:overflow-hidden animate-rise">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[600px]">
          <Image src={trip.image} alt={trip.title} fill placeholder="blur" sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl leading-none backdrop-blur md:hidden"
            aria-label="Schliessen"
          >
            ×
          </button>
        </div>
        <div className="flex flex-col p-6 sm:p-10 md:overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[#14201f]/55">{trip.place} · {trip.days} Tage</p>
            <button
              onClick={onClose}
              className="-mr-2 -mt-2 hidden h-11 w-11 items-center justify-center rounded-full text-2xl leading-none hover:bg-[#14201f]/5 md:flex"
              aria-label="Schliessen"
            >
              ×
            </button>
          </div>
          <h3 className="mt-4 font-fraunces text-4xl leading-[0.95] font-light tracking-[-0.03em] sm:text-6xl">{trip.title}</h3>
          <p className="mt-6 leading-relaxed text-[#14201f]/70">{trip.teaser}</p>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#14201f]/55">Inklusive</p>
          <ul className="mt-3 divide-y divide-[#14201f]/10 border-y border-[#14201f]/10">
            {trip.highlights.map((h) => (
              <li key={h} className="py-3 text-[15px]">{h}</li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <p className="font-fraunces text-3xl font-light">{trip.price}</p>
            <p className="text-xs text-[#14201f]/50">pro Person im Doppelzimmer</p>
            <button
              onClick={onAsk}
              className="mt-5 w-full rounded-full bg-[#14201f] py-4 font-medium text-white transition-colors hover:bg-[#c2562f]"
            >
              Diese Reise anfragen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InquiryForm({ selected, setSelected }: { selected: string; setSelected: (v: string) => void }) {
  const [sent, setSent] = useState<string | null>(null);

  if (sent !== null) {
    return (
      <div className="self-start rounded-[2rem] bg-[#f4efe7] p-8 text-[#14201f] sm:p-12">
        <p className="font-fraunces text-4xl font-light">Danke{sent ? `, ${sent}` : ""}!</p>
        <p className="mt-3 text-[#14201f]/70">Deine Anfrage ist bei uns. Wir melden uns innert 24 Stunden mit einem persönlichen Vorschlag.</p>
        <p className="mt-4 text-xs text-[#14201f]/45">(Demo: Es wurde keine echte Anfrage gesendet.)</p>
        <button onClick={() => setSent(null)} className="mt-6 text-sm underline underline-offset-4">Neue Anfrage</button>
      </div>
    );
  }

  const field =
    "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/30 focus:border-[#f0a37c] focus:outline-none focus:ring-0 [&>option]:text-[#14201f]";
  const label = "block text-xs uppercase tracking-[0.2em] text-white/45";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(String(new FormData(e.currentTarget).get("name") || ""));
      }}
      className="self-start rounded-[2rem] border border-white/12 bg-white/[0.04] p-6 sm:p-10"
    >
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={label}>Reise</span>
          <select value={selected} onChange={(e) => setSelected(e.target.value)} className={field}>
            <option value="">Noch offen, bitte beraten</option>
            {trips.map((t) => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>Reisezeitraum</span>
          <input name="zeitraum" placeholder="z.B. Juli 2027" className={field} />
        </label>
        <label className="block">
          <span className={label}>Personen</span>
          <select name="personen" defaultValue="2" className={field}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Person" : "Personen"}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={label}>E-Mail</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Wünsche (optional)</span>
          <textarea name="wuensche" rows={2} placeholder="Budget, Hotelwünsche, besondere Anlässe …" className={field} />
        </label>
      </div>
      <button type="submit" className="mt-10 w-full rounded-full bg-[#f0a37c] py-4 font-medium text-[#14201f] transition-colors hover:bg-white">
        Unverbindlich anfragen
      </button>
    </form>
  );
}
