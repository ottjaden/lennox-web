"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { weitblick, type Trip } from "@/lib/demos/reisebuero";

const trips = weitblick.trips as readonly Trip[];

/** Reise-Raster mit Filter, Detail-Ansicht und Anfrageformular */
export function WeitblickTrips({ children }: { children?: React.ReactNode }) {
  const [filter, setFilter] = useState("Alle");
  const [detail, setDetail] = useState<Trip | null>(null);
  const [selected, setSelected] = useState("");

  const visible = filter === "Alle" ? trips : trips.filter((t) => t.categories.includes(filter));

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
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDetail(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [detail]);

  return (
    <>
      <section id="reisen" className="scroll-mt-24 mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#c2562f]">Unsere Reisen</p>
            <h2 className="mt-3 font-fraunces text-4xl leading-tight sm:text-6xl">Wohin soll es gehen?</h2>
          </div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
            {weitblick.categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                  filter === c ? "border-[#1c2a2b] bg-[#1c2a2b] text-white" : "border-[#1c2a2b]/20 hover:border-[#1c2a2b]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setDetail(t)}
              className={`group text-left animate-rise ${i === 0 && filter === "Alle" ? "sm:col-span-2" : ""}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className={`relative overflow-hidden rounded-2xl ${i === 0 && filter === "Alle" ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[4/5]"}`}>
                <Image
                  src={t.image}
                  alt={t.title}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur">
                  {t.days} {t.days === 1 ? "Tag" : "Tage"}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[#1c2a2b]/60">{t.place}</p>
                  <h3 className="mt-1 font-fraunces text-2xl leading-snug">{t.title}</h3>
                </div>
                <p className="shrink-0 pt-6 text-sm font-medium">{t.price}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {children}

      {/* Anfrage */}
      <section id="anfrage" className="scroll-mt-24 bg-[#1c2a2b] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#e9a27f]">Reise anfragen</p>
            <h2 className="mt-3 font-fraunces text-4xl leading-tight sm:text-5xl">Erzähl uns von deiner Traumreise.</h2>
            <p className="mt-6 max-w-md leading-relaxed text-[#f5f0e8]/70">
              Wir melden uns innert 24 Stunden mit einem persönlichen Vorschlag. Die Beratung ist kostenlos und unverbindlich.
            </p>
            <div className="mt-10 space-y-2 text-[#f5f0e8]/80">
              <p>{weitblick.address}</p>
              <p>{weitblick.phone} · {weitblick.email}</p>
              <p className="text-[#f5f0e8]/55">{weitblick.hours}</p>
            </div>
          </div>
          <InquiryForm selected={selected} setSelected={setSelected} />
        </div>
      </section>

      {/* Detail-Ansicht */}
      {detail && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={detail.title}>
          <div className="absolute inset-0 bg-[#1c2a2b]/70 backdrop-blur-sm animate-fade" onClick={() => setDetail(null)} />
          <div className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-[#fffdf9] sm:rounded-3xl animate-rise">
            <div className="relative aspect-[16/9]">
              <Image src={detail.image} alt={detail.title} fill placeholder="blur" sizes="(min-width: 900px) 900px, 100vw" className="object-cover" />
              <button
                onClick={() => setDetail(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl backdrop-blur"
                aria-label="Schliessen"
              >
                ×
              </button>
            </div>
            <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="text-sm text-[#1c2a2b]/60">{detail.place} · {detail.days} Tage</p>
                <h3 className="mt-2 font-fraunces text-3xl leading-tight sm:text-4xl">{detail.title}</h3>
                <p className="mt-4 leading-relaxed text-[#1c2a2b]/75">{detail.teaser}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Inklusive</p>
                <ul className="mt-3 space-y-2 text-[15px] text-[#1c2a2b]/80">
                  {detail.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-[#c2562f]">—</span> {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-fraunces text-2xl">{detail.price}</p>
                <p className="text-xs text-[#1c2a2b]/50">pro Person im Doppelzimmer</p>
                <button
                  onClick={() => askFor(detail.id)}
                  className="mt-5 w-full rounded-full bg-[#c2562f] py-3.5 font-medium text-white transition-colors hover:bg-[#1c2a2b]"
                >
                  Diese Reise anfragen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InquiryForm({ selected, setSelected }: { selected: string; setSelected: (v: string) => void }) {
  const [sent, setSent] = useState<string | null>(null);

  if (sent !== null) {
    return (
      <div className="rounded-3xl bg-[#f5f0e8] p-8 text-[#1c2a2b] sm:p-10">
        <p className="font-fraunces text-3xl">Danke{sent ? `, ${sent}` : ""}!</p>
        <p className="mt-3 text-[#1c2a2b]/75">Deine Anfrage ist bei uns. Wir melden uns innert 24 Stunden mit einem persönlichen Vorschlag.</p>
        <p className="mt-4 text-xs text-[#1c2a2b]/45">(Demo: Es wurde keine echte Anfrage gesendet.)</p>
        <button onClick={() => setSent(null)} className="mt-6 text-sm underline underline-offset-4">Neue Anfrage</button>
      </div>
    );
  }

  const field = "w-full rounded-xl border border-[#1c2a2b]/15 bg-white px-4 py-3.5 text-base text-[#1c2a2b] focus:border-[#c2562f] focus:outline-none";
  const label = "mb-1.5 block text-sm text-[#1c2a2b]/70";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(String(new FormData(e.currentTarget).get("name") || ""));
      }}
      className="rounded-3xl bg-[#f5f0e8] p-6 text-[#1c2a2b] sm:p-10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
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
          <textarea name="wuensche" rows={3} placeholder="Budget, Hotelwünsche, besondere Anlässe …" className={field} />
        </label>
      </div>
      <button type="submit" className="mt-6 w-full rounded-full bg-[#c2562f] py-4 font-medium text-white transition-colors hover:bg-[#1c2a2b]">
        Unverbindlich anfragen
      </button>
    </form>
  );
}
