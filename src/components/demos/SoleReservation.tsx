"use client";

import { useState } from "react";

const times = ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export function SoleReservation() {
  const [done, setDone] = useState<null | { name: string; date: string; time: string; guests: string }>(null);
  const [time, setTime] = useState("19:00");
  const today = new Date().toISOString().split("T")[0];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setDone({ name: d.name, date: d.date, time, guests: d.guests });
  }

  if (done) {
    const date = new Date(done.date).toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "long" });
    return (
      <div className="mt-10 rounded-3xl border border-[#7d8b4e]/40 bg-[#7d8b4e]/10 p-8">
        <p className="font-playfair text-3xl">Grazie, {done.name}!</p>
        <p className="mt-3 text-[#3b2a1e]/80">
          Deine Anfrage für <strong>{done.guests} Personen</strong> am <strong>{date}</strong> um <strong>{done.time} Uhr</strong> ist eingegangen. Du erhältst in Kürze eine Bestätigung per E-Mail.
        </p>
        <p className="mt-4 text-xs text-[#3b2a1e]/50">(Demo: Es wurde keine echte Reservation gesendet.)</p>
        <button onClick={() => setDone(null)} className="mt-6 text-sm underline underline-offset-4">Neue Reservation</button>
      </div>
    );
  }

  const input = "w-full rounded-xl border border-[#3b2a1e]/20 bg-white/60 px-4 py-3.5 text-base focus:border-[#b8532b] focus:outline-none";
  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Datum</span>
          <input type="date" name="date" min={today} defaultValue={today} required className={input} suppressHydrationWarning />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Personen</span>
          <select name="guests" defaultValue="2" className={input}>
            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Person" : "Personen"}</option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Uhrzeit</span>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {times.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setTime(t)}
              className={`rounded-xl border py-2.5 text-sm transition-colors ${
                time === t ? "border-[#b8532b] bg-[#b8532b] text-white" : "border-[#3b2a1e]/20 bg-white/40 hover:border-[#3b2a1e]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Name</span>
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Telefon</span>
          <input name="phone" type="tel" required autoComplete="tel" className={input} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[#3b2a1e]/70">Wünsche (optional)</span>
        <textarea name="notes" rows={3} placeholder="z.B. Kinderstuhl, Geburtstag, Allergien …" className={input} />
      </label>
      <button type="submit" className="w-full rounded-full bg-[#b8532b] py-4 text-base text-white transition-colors hover:bg-[#3b2a1e]">
        Reservation anfragen
      </button>
    </form>
  );
}
