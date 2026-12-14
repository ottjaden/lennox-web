"use client";

import { useEffect, useRef, useState } from "react";

/** Blendet Inhalte beim Scrollen weich ein */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Zählt eine Zahl hoch, sobald sie sichtbar wird */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        setVal(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/** Karte, die sich der Maus entgegen neigt (3D) */
export function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateZ(0)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    ref.current!.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}
    >
      {children}
    </div>
  );
}

/** Riesiger Titel, dessen Buchstaben auf die Maus reagieren */
export function HoverLetters({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block transition-[transform,color] duration-300 ease-out hover:-translate-y-[0.08em] hover:text-[#ff5a1f]"
          style={{ animation: `rise .9s cubic-bezier(.2,.8,.2,1) ${i * 45}ms both` }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Kugel im Hero, die der Maus mit Verzögerung folgt (Parallax) */
export function ParallaxBall() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 60;
      ty = (e.clientY / window.innerHeight - 0.5) * 40;
    };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${x * 2}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="h-full w-full">
      <div className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffb08f_0%,#ff5a1f_35%,#b8340a_75%,#6e1e05_100%)] shadow-[inset_-30px_-40px_80px_rgba(0,0,0,0.35)]">
        <span className="absolute left-[38%] top-[26%] h-[9%] w-[9%] rounded-full bg-black/60 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]" />
        <span className="absolute left-[54%] top-[24%] h-[9%] w-[9%] rounded-full bg-black/60 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]" />
        <span className="absolute left-[47%] top-[40%] h-[10%] w-[10%] rounded-full bg-black/60 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.6)]" />
      </div>
    </div>
  );
}
