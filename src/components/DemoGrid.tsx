"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { demos, site, type Demo } from "@/lib/site";
import { BrowserFrame } from "./BrowserFrame";
import { DemoPreview } from "./DemoPreview";
import { Arrow } from "./ui";

type OpenState = { demo: Demo; from: DOMRect; card: HTMLElement };

/**
 * Raster mit den Demo-Karten. Ein Klick öffnet die Demo direkt auf der Seite:
 * Die Karte wächst zu einem grossen Browserfenster, in dem man alles ausprobieren kann.
 */
export function DemoGrid({ detailed = false, extra }: { detailed?: boolean; extra?: React.ReactNode }) {
  const [open, setOpen] = useState<OpenState | null>(null);

  const onOpen = (e: React.MouseEvent<HTMLAnchorElement>, demo: Demo) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // neuer Tab bleibt möglich
    e.preventDefault();
    const card = e.currentTarget.querySelector<HTMLElement>("[data-frame]") ?? e.currentTarget;
    setOpen({ demo, from: card.getBoundingClientRect(), card });
  };

  return (
    <>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-10">
        {demos.map((d, i) => (
          <a key={d.slug} href={`/demos/${d.slug}`} onClick={(e) => onOpen(e, d)} className="group block">
            <div data-frame className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
              <BrowserFrame url={d.url}>
                <div className="relative">
                  <DemoPreview theme={d.theme} />
                  <div className="absolute inset-0 flex items-center justify-center bg-fg/0 transition-colors duration-300 group-hover:bg-fg/25">
                    <span className="translate-y-2 rounded-full bg-bg px-4 py-2 text-sm font-medium opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Demo ausprobieren
                    </span>
                  </div>
                </div>
              </BrowserFrame>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">
                  Stil {String(i + 1).padStart(2, "0")} · {d.styleTagline}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em]">
                  <em className="font-serif font-normal italic tracking-normal">{d.style}</em>
                </h3>
                <p className="mt-1 text-muted">
                  Beispiel: {d.name}, {d.type}
                </p>
                {detailed && <p className="mt-4 max-w-md leading-relaxed">{d.styleText}</p>}
                {detailed && <p className="mt-2 max-w-md leading-relaxed text-muted">{d.description}</p>}
                {detailed && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.features.map((f) => (
                      <li key={f} className="rounded-full border border-line px-3 py-1 text-sm text-fg/80">{f}</li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                <Arrow className="h-4 w-4" />
              </span>
            </div>
          </a>
        ))}
        {extra}
      </div>
      {open && <DemoViewer key={open.demo.slug} state={open} onClosed={() => setOpen(null)} />}
    </>
  );
}

const EASE = "cubic-bezier(0.22, 0.8, 0.2, 1)";

function DemoViewer({ state, onClosed }: { state: OpenState; onClosed: () => void }) {
  const { demo } = state;
  const winRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const closingRef = useRef(false);

  /** Transform, das das Fenster exakt auf die Karte legt (FLIP-Animation) */
  const transformToCard = (rect: DOMRect) => {
    const el = winRef.current!;
    const to = el.getBoundingClientRect();
    const sx = rect.width / to.width;
    const sy = rect.height / to.height;
    return `translate(${rect.left - to.left}px, ${rect.top - to.top}px) scale(${sx}, ${sy})`;
  };

  useLayoutEffect(() => {
    const el = winRef.current;
    if (!el) return;
    el.style.transformOrigin = "top left";
    el.style.transition = "none";
    el.style.transform = transformToCard(state.from);
    el.getBoundingClientRect(); // Reflow erzwingen
    requestAnimationFrame(() => {
      el.style.transition = `transform 600ms ${EASE}`;
      el.style.transform = "none";
      setVisible(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => {
    const el = winRef.current;
    if (!el || closingRef.current) return;
    closingRef.current = true;
    el.style.transition = `transform 450ms ${EASE}, opacity 450ms ease-in`;
    el.style.transform = transformToCard(state.card.getBoundingClientRect());
    el.style.opacity = "0.4";
    setVisible(false);
    window.setTimeout(onClosed, 430);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClosed, state.card]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [close]);

  const src = `/demos/${demo.slug}`;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={`Demo: ${demo.name}`}>
      <div
        className={`absolute inset-0 bg-fg/60 backdrop-blur-[2px] transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      <div
        ref={winRef}
        className="absolute inset-0 flex flex-col overflow-hidden bg-card will-change-transform md:inset-x-6 md:top-5 md:bottom-5 md:mx-auto md:max-w-[1440px] md:rounded-xl md:shadow-2xl"
      >
        {/* Fensterleiste */}
        <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2.5 sm:gap-3">
          <div className="hidden gap-1.5 sm:flex">
            <button onClick={close} className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-label="Schliessen" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-bg px-3 py-1.5 text-xs text-muted sm:justify-center sm:text-sm">
            <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0" fill="currentColor" aria-hidden="true">
              <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 6H6V4.5a2 2 0 1 1 4 0V7Z" />
            </svg>
            <span className="truncate">{demo.url}</span>
          </div>
          <span className="hidden shrink-0 text-sm text-muted xl:block">Stil {demo.style}</span>
          <div className="hidden items-center rounded-full border border-line p-0.5 md:flex" role="group" aria-label="Ansicht">
            {(["desktop", "mobile"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDevice(d)}
                className={`rounded-full px-3 py-1 text-sm transition-colors ${device === d ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
              >
                {d === "desktop" ? "Computer" : "Handy"}
              </button>
            ))}
          </div>
          <a
            href={src}
            target="_blank"
            rel="noopener"
            className="hidden rounded-full px-3 py-1.5 text-sm text-muted hover:text-fg lg:block"
          >
            Neuer Tab ↗
          </a>
          <button
            ref={closeRef}
            onClick={close}
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-fg px-3.5 text-sm font-medium text-bg hover:bg-accent"
          >
            <span className="hidden sm:inline">Schliessen</span>
            <span aria-hidden="true" className="text-lg leading-none">×</span>
          </button>
        </div>

        {/* Inhalt */}
        <div className={`relative flex-1 overflow-hidden ${device === "mobile" ? "flex items-center justify-center bg-bg p-6" : ""}`}>
          <div
            className={
              device === "mobile"
                ? "relative h-full max-h-[844px] w-[390px] overflow-hidden rounded-[2.5rem] border-[10px] border-fg shadow-2xl"
                : "absolute inset-0"
            }
          >
            <iframe
              src={src}
              title={`Demo-Website ${demo.name}`}
              onLoad={(e) => {
                setLoaded(true);
                // Esc soll auch funktionieren, wenn man in die Demo hineingeklickt hat
                try {
                  e.currentTarget.contentWindow?.addEventListener("keydown", (ev) => ev.key === "Escape" && close());
                } catch {}
              }}
              className={`h-full w-full border-0 bg-white transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          </div>
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-card text-muted">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-fg" />
              <span className="text-sm">Demo wird geladen …</span>
            </div>
          )}
        </div>

        {/* Hinweis unten */}
        <div className="flex items-center justify-between gap-3 border-t border-line bg-card px-4 py-2.5 text-sm">
          <span className="truncate text-muted">
            <span className="hidden sm:inline">Demo-Website von {site.name}. </span>Klick dich ruhig durch.
          </span>
          <Link href="/kontakt" className="shrink-0 font-medium text-accent hover:underline">
            So eine Website anfragen →
          </Link>
        </div>
      </div>
    </div>
  );
}
