"use client";

import { useEffect, useMemo, useState } from "react";
import { strike } from "@/lib/demos/bowling";
import { formatCHF } from "@/lib/site";

function toISO(d: Date) {
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().split("T")[0];
}

/** Stundenpreis pro Bahn je nach Wochentag und Uhrzeit */
function rateFor(date: string, slot: string) {
  const day = new Date(`${date}T12:00:00`).getDay(); // 0 = So
  const hour = Number(slot.split(":")[0]);
  if (day === 0 || day === 5 || day === 6) return strike.prices[2].price;
  if (hour < 17) return strike.prices[0].price;
  return strike.prices[1].price;
}

/** Simulierte Auslastung: pro Datum sind ein paar Slots «ausgebucht» */
function bookedSlots(date: string) {
  let h = 0;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return new Set(strike.slots.filter((_, i) => (h >> i) % 4 === 0));
}

export function StrikeBooking() {
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [duration, setDuration] = useState(1);
  const [persons, setPersons] = useState(4);
  const [shoes, setShoes] = useState(true);
  const [blacklight, setBlacklight] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  useEffect(() => {
    const t = toISO(new Date());
    setToday(t);
    setDate(t);
  }, []);

  const booked = useMemo(() => (date ? bookedSlots(date) : new Set<string>()), [date]);
  useEffect(() => {
    if (slot && booked.has(slot)) setSlot("");
  }, [booked, slot]);

  const lanes = Math.ceil(persons / strike.maxPerLane);
  const rate = date && slot ? rateFor(date, slot) : null;
  const total =
    rate !== null ? lanes * rate * duration + (shoes ? persons * strike.extras[0].price : 0) + (blacklight ? lanes * strike.extras[2].price : 0) : null;

  const dateLabel = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("de-CH", { weekday: "short", day: "numeric", month: "long" })
    : "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const name = String(new FormData(e.currentTarget).get("name") || "");
    setConfirmed(name);
  }

  if (confirmed !== null) {
    return (
      <div className="mt-12 rounded-3xl border border-[#22e6ff] bg-[#22e6ff]/10 p-8 text-center shadow-[0_0_40px_#22e6ff40] sm:p-12">
        <p className="font-bebas text-7xl text-[#22e6ff] [text-shadow:0_0_20px_#22e6ff]">Strike! 🎳</p>
        <p className="mt-4 text-lg">
          Danke{confirmed ? `, ${confirmed}` : ""}! {lanes} {lanes === 1 ? "Bahn" : "Bahnen"} für {persons} Personen am {dateLabel} um {slot} Uhr ({duration} Std.) sind für dich reserviert.
        </p>
        <p className="mt-2 text-white/60">Total vor Ort: {total !== null && formatCHF(total)}</p>
        <p className="mt-6 text-xs text-white/40">(Demo: Es wurde keine echte Reservation gesendet.)</p>
        <button onClick={() => setConfirmed(null)} className="mt-6 text-sm text-[#22e6ff] underline underline-offset-4">
          Neue Reservation
        </button>
      </div>
    );
  }

  const box = "rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6";
  const label = "mb-3 block text-xs uppercase tracking-[0.2em] text-white/55";
  const input = "w-full rounded-xl border border-white/15 bg-[#0d0820] px-4 py-3.5 text-base text-white [color-scheme:dark] focus:border-[#ff2bd6] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className={`${box} grid gap-5 sm:grid-cols-2`}>
          <label className="block">
            <span className={label}>1 · Datum</span>
            <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} required className={input} />
          </label>
          <div>
            <span className={label}>2 · Personen</span>
            <div className="flex items-center justify-between rounded-xl border border-white/15 bg-[#0d0820] p-1.5">
              <button type="button" onClick={() => setPersons((p) => Math.max(1, p - 1))} className="h-11 w-11 rounded-lg bg-white/10 text-2xl" aria-label="Weniger Personen">−</button>
              <span className="font-bebas text-3xl">{persons}</span>
              <button type="button" onClick={() => setPersons((p) => Math.min(30, p + 1))} className="h-11 w-11 rounded-lg bg-[#ff2bd6] text-2xl text-[#07040f]" aria-label="Mehr Personen">+</button>
            </div>
            <p className="mt-2 text-xs text-white/50">= {lanes} {lanes === 1 ? "Bahn" : "Bahnen"} (max. {strike.maxPerLane} pro Bahn)</p>
          </div>
        </div>

        <div className={box}>
          <span className={label}>3 · Uhrzeit</span>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {strike.slots.map((s) => {
              const isBooked = booked.has(s);
              const active = slot === s;
              return (
                <button
                  type="button"
                  key={s}
                  disabled={isBooked}
                  onClick={() => setSlot(s)}
                  className={`rounded-xl border py-3 font-bebas text-xl tracking-wider transition-all ${
                    isBooked
                      ? "cursor-not-allowed border-white/5 text-white/20 line-through"
                      : active
                        ? "border-[#ff2bd6] bg-[#ff2bd6] text-[#07040f] shadow-[0_0_20px_#ff2bd6aa]"
                        : "border-white/15 hover:border-[#ff2bd6]"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-white/40">Durchgestrichen = bereits ausgebucht</p>
        </div>

        <div className={`${box} grid gap-5 sm:grid-cols-2`}>
          <div>
            <span className={label}>4 · Dauer</span>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((d) => (
                <button
                  type="button"
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`rounded-xl border py-3 text-sm font-semibold ${duration === d ? "border-[#22e6ff] bg-[#22e6ff] text-[#07040f]" : "border-white/15"}`}
                >
                  {d} Std.
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <span className={label}>Extras</span>
            <Toggle checked={shoes} onChange={setShoes} label={`Bowlingschuhe (${formatCHF(strike.extras[0].price)} p. P.)`} />
            <Toggle checked={blacklight} onChange={setBlacklight} label={`Schwarzlicht (+${formatCHF(strike.extras[2].price)} p. Bahn)`} />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="h-fit rounded-3xl border border-[#ff2bd6]/50 bg-[linear-gradient(160deg,#1a0b2e,#0d0820)] p-6 shadow-[0_0_50px_#ff2bd630] sm:p-8 lg:sticky lg:top-32">
        <p className="font-bebas text-3xl tracking-wider">Deine Reservation</p>
        <dl className="mt-5 space-y-3 text-sm">
          <Row k="Datum" v={dateLabel || "–"} />
          <Row k="Zeit" v={slot ? `${slot} Uhr · ${duration} Std.` : "Bitte wählen"} />
          <Row k="Personen" v={`${persons} · ${lanes} ${lanes === 1 ? "Bahn" : "Bahnen"}`} />
          <Row k="Tarif" v={rate !== null ? `${formatCHF(rate)} / Bahn / Std.` : "–"} />
        </dl>
        <div className="mt-6 flex items-baseline justify-between border-t border-white/15 pt-5">
          <span className="text-white/60">Total</span>
          <span className="font-bebas text-5xl text-[#ff2bd6] [text-shadow:0_0_14px_#ff2bd690]">{total !== null ? formatCHF(total) : "–"}</span>
        </div>
        <div className="mt-6 space-y-3">
          <input name="name" required placeholder="Name" autoComplete="name" className={input} aria-label="Name" />
          <input name="phone" type="tel" required placeholder="Telefon" autoComplete="tel" className={input} aria-label="Telefon" />
        </div>
        <button
          type="submit"
          disabled={!slot}
          className="mt-5 w-full rounded-xl bg-[#ff2bd6] py-4 font-bebas text-2xl tracking-wider text-[#07040f] shadow-[0_0_30px_#ff2bd6aa] transition-opacity disabled:opacity-40 disabled:shadow-none"
        >
          {slot ? "Verbindlich reservieren" : "Uhrzeit wählen"}
        </button>
        <p className="mt-3 text-center text-xs text-white/40">Bezahlung vor Ort mit Karte, TWINT oder bar</p>
      </div>
    </form>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-white/50">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center gap-3 text-left text-sm">
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-[#22e6ff]" : "bg-white/15"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${checked ? "left-[1.375rem]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}
