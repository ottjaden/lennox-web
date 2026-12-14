"use client";

import { useEffect, useMemo, useState } from "react";
import { rapido, type RapidoItem } from "@/lib/demos/lieferdienst";
import { formatCHF } from "@/lib/site";

const allItems: RapidoItem[] = rapido.categories.flatMap((c) => [...c.items]);
const itemById = new Map<string, RapidoItem>(allItems.map((i) => [i.id, i]));

type OrderForm = { name: string; street: string; payment: string; notes: string };
type ZipState = "empty" | "invalid" | "ok" | "outside";

function checkZip(zip: string): ZipState {
  if (!zip) return "empty";
  if (!/^\d{4}$/.test(zip)) return "invalid";
  const n = Number(zip);
  return n >= rapido.zipRange.from && n <= rapido.zipRange.to ? "ok" : "outside";
}

const ink = "#1f1a17";
const tomato = "#ff4b2b";

export function RapidoApp() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [zip, setZip] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [form, setForm] = useState<OrderForm>({ name: "", street: "", payment: "TWINT", notes: "" });

  const zipState = checkZip(zip);

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, q]) => q > 0)
        .map(([id, qty]) => ({ item: itemById.get(id)!, qty })),
    [cart],
  );
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  const change = (id: string, delta: number) => {
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + delta) }));
    if (delta > 0) setBump((b) => b + 1);
  };

  const cartProps = { lines, total, zip, setZip, zipState, change, form, setForm };

  return (
    <div className="min-h-screen bg-[#fff4dc] pb-28 font-fredoka text-[#1f1a17] lg:pb-0">
      {/* Header */}
      <header className="sticky top-[var(--bar)] z-40 border-b-2 border-[#1f1a17] bg-[#fff4dc]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#top" className="flex items-center gap-2">
            <span className="rounded-full bg-[#ff4b2b] px-3.5 py-1 text-xl font-semibold text-white shadow-[3px_3px_0_#1f1a17]">rapido!</span>
            <span className="hidden text-sm font-medium sm:inline">Pizza Kurier</span>
          </a>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-white px-3 py-1.5 text-sm font-medium sm:inline">Lieferzeit {rapido.deliveryTime}</span>
            <button
              onClick={() => setSheetOpen(true)}
              className="flex items-center gap-2 rounded-full bg-[#1f1a17] px-4 py-2 text-sm font-medium text-white lg:hidden"
            >
              <CartIcon className="h-4 w-4" /> <span key={bump} className="animate-[rise_.35s_ease-out]">{count}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-10 pb-14 sm:pt-16 md:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10">
            <p className="inline-block -rotate-2 rounded-full bg-[#ffc93c] px-4 py-1.5 text-sm font-semibold shadow-[3px_3px_0_#1f1a17]">
              Aarau & Umgebung · Gratis Lieferung
            </p>
            <h1 className="mt-6 text-[3.4rem] leading-[0.92] font-bold tracking-tight sm:text-7xl lg:text-8xl">
              Heisse Pizza.
              <br />
              <span className="text-[#ff4b2b]">Schnell</span> da.
            </h1>
            <p className="mt-5 max-w-md text-lg text-[#1f1a17]/75">
              Steinofenpizza, frisch belegt und in {rapido.deliveryTime} bei dir. Bestellen geht ganz einfach per WhatsApp.
            </p>

            {/* PLZ-Check */}
            <div className="mt-8 max-w-md rounded-3xl border-2 border-[#1f1a17] bg-white p-4 shadow-[5px_5px_0_#1f1a17]">
              <label htmlFor="zip-hero" className="text-sm font-semibold">Liefern wir zu dir?</label>
              <div className="mt-2 flex gap-2">
                <input
                  id="zip-hero"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="Deine PLZ, z.B. 5000"
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                  className="min-w-0 flex-1 rounded-2xl border-2 border-[#1f1a17]/15 bg-[#fff4dc] px-4 py-3 text-lg focus:border-[#1f1a17] focus:outline-none"
                />
                <a href="#menu" className="flex items-center rounded-2xl bg-[#ff4b2b] px-5 font-semibold text-white">Los</a>
              </div>
              <ZipMessage state={zipState} />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute inset-[8%] rounded-full bg-[#ffc93c]" />
            <Pizza className="relative w-full animate-[spin_40s_linear_infinite]" variant={0} />
            <span className="absolute left-0 top-[10%] rotate-[-8deg] rounded-2xl bg-white px-3 py-2 text-sm font-semibold shadow-[3px_3px_0_#1f1a17]">
              Aus dem Steinofen
            </span>
            <span className="absolute bottom-[8%] right-0 rotate-[6deg] rounded-2xl bg-[#2fbf71] px-3 py-2 text-sm font-semibold text-white shadow-[3px_3px_0_#1f1a17]">
              Ab {formatCHF(rapido.minOrder)}
            </span>
          </div>
        </div>

        <div className="border-y-2 border-[#1f1a17] bg-[#ff4b2b] py-3 text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-1 px-4 text-sm font-medium sm:text-base">
            <span>Lieferung gratis</span>
            <span>{rapido.deliveryTime}</span>
            <span>TWINT, Karte oder bar</span>
            <span>PLZ {rapido.zipRange.from}–{rapido.zipRange.to}</span>
          </div>
        </div>
      </section>

      {/* Menu + Cart */}
      <section id="menu" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 lg:grid lg:grid-cols-[1fr_22rem] lg:gap-8">
        <div>
          <nav className="sticky top-[calc(var(--bar)+4.35rem)] z-30 -mx-4 mb-6 flex gap-2 overflow-x-auto bg-[#fff4dc] px-4 py-3 [scrollbar-width:none]">
            {rapido.categories.map((c) => (
              <a
                key={c.id}
                href={`#cat-${c.id}`}
                className="shrink-0 rounded-full border-2 border-[#1f1a17] bg-white px-4 py-2 text-sm font-semibold hover:bg-[#ffc93c]"
              >
                {c.label}
              </a>
            ))}
          </nav>

          {rapido.categories.map((c, ci) => (
            <div key={c.id} id={`cat-${c.id}`} className="mb-12 scroll-mt-44">
              <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
                {c.label}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {c.items.map((item, ii) => {
                  const qty = cart[item.id] ?? 0;
                  return (
                    <article
                      key={item.id}
                      className={`flex gap-4 rounded-3xl border-2 bg-white p-4 transition-all ${
                        qty ? "border-[#1f1a17] shadow-[4px_4px_0_#1f1a17]" : "border-[#1f1a17]/10"
                      }`}
                    >
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#fff4dc]">
                        {c.id === "pizza" ? <Pizza className="h-16 w-16" variant={ii} /> : <ItemIcon kind={c.id} className="h-14 w-14" />}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="text-lg font-semibold leading-tight">{item.name}</h3>
                          {item.tag && <span className="rounded-full bg-[#ffc93c] px-2 py-0.5 text-[11px] font-semibold">{item.tag}</span>}
                          {item.veg && ci < 3 && <span className="rounded-full border border-[#2fbf71] px-1.5 text-[10px] font-semibold uppercase text-[#1d9a57]">Vegi</span>}
                        </div>
                        <p className="mt-0.5 text-sm text-[#1f1a17]/60">{item.desc}</p>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <span className="font-semibold">{formatCHF(item.price)}</span>
                          {qty === 0 ? (
                            <button
                              onClick={() => change(item.id, 1)}
                              className="rounded-full bg-[#ff4b2b] px-4 py-1.5 text-sm font-semibold text-white active:scale-95"
                              aria-label={`${item.name} hinzufügen`}
                            >
                              + Hinzufügen
                            </button>
                          ) : (
                            <Stepper qty={qty} onMinus={() => change(item.id, -1)} onPlus={() => change(item.id, 1)} label={item.name} />
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop cart */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-3xl border-2 border-[#1f1a17] bg-white p-5 shadow-[6px_6px_0_#1f1a17]">
            <Cart {...cartProps} />
          </div>
        </aside>
      </section>

      {/* Info */}
      <section className="border-t-2 border-[#1f1a17] bg-[#1f1a17] px-4 py-14 text-[#fff4dc]">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold">Öffnungszeiten</p>
            <p className="mt-2 text-[#fff4dc]/70">{rapido.hours}</p>
          </div>
          <div>
            <p className="text-2xl font-semibold">Liefergebiet</p>
            <p className="mt-2 text-[#fff4dc]/70">
              Aarau und Umgebung, PLZ {rapido.zipRange.from} bis {rapido.zipRange.to}. Mindestbestellwert {formatCHF(rapido.minOrder)}.
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold">Fragen?</p>
            <p className="mt-2 text-[#fff4dc]/70">Ruf uns an: {rapido.phone}</p>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-6xl text-xs text-[#fff4dc]/40">Fiktiver Betrieb · Demo-Website von Lennox Studio</p>
      </section>

      {/* Mobile bottom bar */}
      {count > 0 && !sheetOpen && (
        <div className="fixed inset-x-0 bottom-0 z-40 p-3 lg:hidden">
          <button
            onClick={() => setSheetOpen(true)}
            className="flex w-full items-center justify-between rounded-full border-2 border-[#1f1a17] bg-[#ff4b2b] px-5 py-4 font-semibold text-white shadow-[4px_4px_0_#1f1a17] animate-rise"
          >
            <span className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-[#ff4b2b]">{count}</span>
              Warenkorb ansehen
            </span>
            <span>{formatCHF(total)}</span>
          </button>
        </div>
      )}

      {/* Mobile sheet */}
      <div className={`fixed inset-0 z-[70] transition-[visibility] duration-300 lg:hidden ${sheetOpen ? "visible" : "pointer-events-none invisible"}`} aria-hidden={!sheetOpen}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${sheetOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setSheetOpen(false)}
        />
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[2rem] border-t-2 border-[#1f1a17] bg-white p-5 pb-8 transition-transform duration-300 ${
            sheetOpen ? "translate-y-0" : "translate-y-full"
          }`}
          role="dialog"
          aria-label="Warenkorb"
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#1f1a17]/20" />
          <button onClick={() => setSheetOpen(false)} className="absolute right-5 top-5 text-2xl leading-none" aria-label="Schliessen">
            ×
          </button>
          <Cart {...cartProps} />
        </div>
      </div>
    </div>
  );
}

function ZipMessage({ state }: { state: ZipState }) {
  if (state === "empty") return <p className="mt-2 text-sm text-[#1f1a17]/50">Wir liefern in die PLZ {rapido.zipRange.from}–{rapido.zipRange.to}.</p>;
  if (state === "invalid") return <p className="mt-2 text-sm text-[#1f1a17]/60">Bitte eine 4-stellige PLZ eingeben.</p>;
  if (state === "ok") return <p className="mt-2 text-sm font-semibold text-[#1d9a57]">✓ Super, wir liefern zu dir!</p>;
  return <p className="mt-2 text-sm font-semibold text-[#ff4b2b]">✗ Leider liefern wir (noch) nicht in diese PLZ. Abholen geht immer!</p>;
}

function Stepper({ qty, onMinus, onPlus, label }: { qty: number; onMinus: () => void; onPlus: () => void; label: string }) {
  return (
    <div className="flex items-center gap-1 rounded-full border-2 border-[#1f1a17] bg-[#fff4dc]">
      <button onClick={onMinus} className="h-8 w-8 rounded-full text-lg font-semibold" aria-label={`${label} entfernen`}>−</button>
      <span className="w-5 text-center font-semibold">{qty}</span>
      <button onClick={onPlus} className="h-8 w-8 rounded-full bg-[#1f1a17] text-lg font-semibold text-white" aria-label={`${label} hinzufügen`}>+</button>
    </div>
  );
}

function Cart({
  lines,
  total,
  zip,
  setZip,
  zipState,
  change,
  form,
  setForm,
}: {
  lines: { item: RapidoItem; qty: number }[];
  total: number;
  zip: string;
  setZip: (z: string) => void;
  zipState: ZipState;
  change: (id: string, d: number) => void;
  form: OrderForm;
  setForm: React.Dispatch<React.SetStateAction<OrderForm>>;
}) {
  const { name, street, payment, notes } = form;
  const set = (k: keyof OrderForm) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setName = set("name");
  const setStreet = set("street");
  const setPayment = set("payment");
  const setNotes = set("notes");

  const missing = Math.max(0, rapido.minOrder - total);
  const progress = Math.min(100, (total / rapido.minOrder) * 100);
  const canOrder = lines.length > 0 && missing === 0 && zipState === "ok" && name.trim() && street.trim();

  const message = [
    "Hallo Rapido! Ich möchte bestellen:",
    "",
    ...lines.map((l) => `${l.qty}× ${l.item.name} (${formatCHF(l.qty * l.item.price)})`),
    "",
    `Total: ${formatCHF(total)}`,
    "",
    `Name: ${name}`,
    `Adresse: ${street}, ${zip}`,
    `Bezahlung: ${payment}`,
    notes ? `Bemerkung: ${notes}` : "",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n")
    .trim();
  const waHref = `https://wa.me/${rapido.whatsapp}?text=${encodeURIComponent(message)}`;

  const field = "w-full rounded-2xl border-2 border-[#1f1a17]/15 bg-[#fff4dc] px-4 py-3 text-base focus:border-[#1f1a17] focus:outline-none";

  return (
    <div>
      <h2 className="text-2xl font-bold">Dein Warenkorb</h2>
      {lines.length === 0 ? (
        <div className="py-10 text-center">
          <CartIcon className="mx-auto h-12 w-12 text-[#1f1a17]/25" />
          <p className="mt-3 text-[#1f1a17]/60">Noch leer. Wie wär&apos;s mit einer Margherita?</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y-2 divide-dashed divide-[#1f1a17]/10">
          {lines.map(({ item, qty }) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{item.name}</p>
                <p className="text-sm text-[#1f1a17]/60">{formatCHF(item.price * qty)}</p>
              </div>
              <Stepper qty={qty} onMinus={() => change(item.id, -1)} onPlus={() => change(item.id, 1)} label={item.name} />
            </li>
          ))}
        </ul>
      )}

      {/* Mindestbestellwert */}
      <div className="mt-4 rounded-2xl bg-[#fff4dc] p-3">
        <div className="h-2.5 overflow-hidden rounded-full bg-[#1f1a17]/10">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: missing ? tomato : "#2fbf71" }} />
        </div>
        <p className="mt-2 text-sm">
          {missing > 0 ? (
            <>Noch <strong>{formatCHF(missing)}</strong> bis zum Mindestbestellwert von {formatCHF(rapido.minOrder)}.</>
          ) : (
            <span className="font-semibold text-[#1d9a57]">✓ Mindestbestellwert erreicht</span>
          )}
        </p>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t-2 border-[#1f1a17] pt-4">
        <span className="font-semibold">Total</span>
        <span className="text-2xl font-bold">{formatCHF(total)}</span>
      </div>
      <p className="text-right text-xs text-[#1f1a17]/50">inkl. Lieferung</p>

      {/* Lieferdaten */}
      <div className="mt-5 space-y-3">
        <div>
          <input
            inputMode="numeric"
            maxLength={4}
            placeholder="PLZ"
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            className={field}
            aria-label="PLZ"
          />
          {zipState !== "empty" && <ZipMessage state={zipState} />}
        </div>
        <input placeholder="Strasse & Nr." value={street} onChange={(e) => setStreet(e.target.value)} className={field} aria-label="Strasse und Nummer" autoComplete="street-address" />
        <input placeholder="Dein Name" value={name} onChange={(e) => setName(e.target.value)} className={field} aria-label="Name" autoComplete="name" />
        <div className="grid grid-cols-3 gap-2">
          {["TWINT", "Bar", "Karte"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPayment(p)}
              className={`rounded-2xl border-2 py-2.5 text-sm font-semibold ${p === payment ? "border-[#1f1a17] bg-[#1f1a17] text-white" : "border-[#1f1a17]/15"}`}
            >
              {p}
            </button>
          ))}
        </div>
        <textarea placeholder="Bemerkung (z.B. 2. Stock, klingeln bei Müller)" value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className={field} aria-label="Bemerkung" />
      </div>

      <a
        href={canOrder ? waHref : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!canOrder}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#1f1a17] py-4 text-base font-semibold transition-all ${
          canOrder ? "bg-[#25d366] text-white shadow-[4px_4px_0_#1f1a17] active:translate-y-0.5 active:shadow-none" : "pointer-events-none bg-[#1f1a17]/10 text-[#1f1a17]/40"
        }`}
      >
        <WhatsAppIcon /> Per WhatsApp bestellen
      </a>
      {!canOrder && lines.length > 0 && (
        <p className="mt-2 text-center text-xs text-[#1f1a17]/50">
          {missing > 0 ? "Mindestbestellwert noch nicht erreicht" : zipState !== "ok" ? "Bitte gültige PLZ im Liefergebiet eingeben" : "Bitte Name und Adresse ausfüllen"}
        </p>
      )}
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function CartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2" />
      <circle cx="9.5" cy="20" r="1.3" />
      <circle cx="17.5" cy="20" r="1.3" />
    </svg>
  );
}

/** Flache Mini-Illustrationen statt Emojis */
function ItemIcon({ kind, className = "" }: { kind: string; className?: string }) {
  if (kind === "salat")
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M8 30h48a24 22 0 0 1-48 0Z" fill="#fff" stroke={ink} strokeWidth="2.5" />
        <circle cx="22" cy="26" r="8" fill="#3f8f3a" stroke={ink} strokeWidth="2" />
        <circle cx="36" cy="23" r="9" fill="#6fbf4a" stroke={ink} strokeWidth="2" />
        <circle cx="46" cy="27" r="6" fill="#e84a2a" stroke={ink} strokeWidth="2" />
      </svg>
    );
  if (kind === "dessert")
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <path d="M10 46 32 18l22 28Z" fill="#ffe2b8" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M10 46h44v8H10Z" fill="#8a5a3b" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="32" cy="16" r="5" fill="#e84a2a" stroke={ink} strokeWidth="2" />
      </svg>
    );
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M26 6h12v10l6 8v32a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V24l6-8Z" fill="#ffc93c" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M20 32h24v14H20Z" fill="#ff4b2b" stroke={ink} strokeWidth="2.5" />
    </svg>
  );
}

const toppingSets = [
  { sauce: "#e84a2a", dots: "#fff7e0", leaf: "#3f8f3a" },
  { sauce: "#d63a1f", dots: "#9e1b12", leaf: "#f2b632" },
  { sauce: "#e84a2a", dots: "#f3b6a6", leaf: "#8a6a4a" },
  { sauce: "#f6e2a8", dots: "#d9c27a", leaf: "#6f8f4a" },
  { sauce: "#e84a2a", dots: "#a6b5bf", leaf: "#6b2a5a" },
  { sauce: "#d63a1f", dots: "#9e1b12", leaf: "#2fbf71" },
  { sauce: "#e84a2a", dots: "#3f8f3a", leaf: "#ffc93c" },
];
const dotPos = [[35, 32], [62, 30], [50, 52], [30, 60], [66, 62], [48, 74], [72, 45], [26, 44]];

function Pizza({ className = "", variant = 0 }: { className?: string; variant?: number }) {
  const t = toppingSets[variant % toppingSets.length];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#f0b552" stroke={ink} strokeWidth="2" />
      <circle cx="50" cy="50" r="40" fill={t.sauce} />
      <circle cx="50" cy="50" r="37" fill="#ffd66b" opacity=".45" />
      {dotPos.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill={t.dots} />
      ))}
      {[[42, 42], [58, 45], [40, 70], [60, 74], [70, 56]].map(([x, y]) => (
        <ellipse key={`l${x}${y}`} cx={x} cy={y} rx="3.5" ry="2" fill={t.leaf} transform={`rotate(${x} ${x} ${y})`} />
      ))}
    </svg>
  );
}
