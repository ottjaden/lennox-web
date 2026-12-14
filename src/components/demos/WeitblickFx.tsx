"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video in Dauerschleife: stumm, ohne Play-Symbol, ohne Zeitleiste, ohne Bedienelemente.
 * Pausiert automatisch, wenn es nicht sichtbar ist (spart Akku).
 */
export function LoopVideo({
  src,
  srcSmall,
  poster,
  className = "",
  pauseOffscreen = true,
}: {
  src: string;
  srcSmall?: string;
  poster?: string;
  className?: string;
  pauseOffscreen?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const play = () => {
      if (v.paused) v.play().catch(() => {});
    };
    play();
    // Manche Handys (z.B. Stromsparmodus) erlauben Autoplay erst nach der ersten Berührung
    window.addEventListener("pointerdown", play, { once: true });
    window.addEventListener("touchstart", play, { once: true, passive: true });

    let io: IntersectionObserver | undefined;
    if (pauseOffscreen) {
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { threshold: 0.01 });
      io.observe(v);
    }
    return () => {
      io?.disconnect();
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("touchstart", play);
    };
  }, [pauseOffscreen]);

  return (
    <video
      ref={ref}
      className={`wb-video pointer-events-none select-none ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
      aria-hidden="true"
      tabIndex={-1}
    >
      {srcSmall && <source src={srcSmall} type="video/mp4" media="(max-width: 767px)" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}

/**
 * Start-Bildschirm: Vollbild-Video und nur ein Knopf «Start».
 * Beim Klick fährt der Vorhang nach oben weg und die Website erscheint.
 */
export function WeitblickIntro({
  video,
  videoSmall,
  poster,
  caption,
}: {
  video: string;
  videoSmall: string;
  poster: string;
  caption: string;
}) {
  const [phase, setPhase] = useState<"show" | "leave" | "done">("show");

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      root.removeAttribute("data-entered");
    };
  }, []);

  const start = () => {
    if (phase !== "show") return;
    window.scrollTo(0, 0);
    setPhase("leave");
    const root = document.documentElement;
    // Website-Animationen kurz nach dem Vorhang starten
    setTimeout(() => root.setAttribute("data-entered", ""), 250);
    setTimeout(() => {
      setPhase("done");
      root.style.overflow = "";
    }, 1400);
  };

  if (phase === "done") return null;
  const leaving = phase === "leave";
  const ease = "ease-[cubic-bezier(.76,0,.24,1)]";

  return (
    <div
      className={`fixed inset-0 z-[95] overflow-hidden bg-[#0e1615] text-white transition-[clip-path] duration-[1300ms] ${ease} ${
        leaving ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]"
      }`}
    >
      <div className={`absolute inset-0 transition-transform duration-[1300ms] ${ease} ${leaving ? "-translate-y-[18%] scale-110" : ""}`}>
        <LoopVideo src={video} srcSmall={videoSmall} poster={poster} pauseOffscreen={false} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.35)_100%)]" />
      </div>

      <div className={`absolute inset-0 transition-opacity duration-500 ${leaving ? "opacity-0" : "opacity-100"}`}>
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-8 animate-fade">
          <span className="font-fraunces text-2xl font-light tracking-[-0.02em]">
            Weitblick<span className="text-[#f0a37c]">.</span>
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-white/75">Reisebüro · Aarau</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={start}
            className="group relative flex h-32 w-32 items-center justify-center rounded-full border border-white/70 bg-white/5 backdrop-blur-[2px] transition-all duration-500 hover:scale-105 hover:border-white hover:bg-white focus-visible:outline-white sm:h-36 sm:w-36 animate-fade"
            aria-label="Website starten"
          >
            <span className="absolute inset-0 rounded-full border border-white/40 animate-[wb-pulse_2.8s_ease-out_infinite]" />
            <span className="font-fraunces text-2xl font-light tracking-[0.02em] text-white transition-colors duration-500 group-hover:text-[#14201f]">
              Start
            </span>
          </button>
        </div>

        <p className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.3em] text-white/70 sm:bottom-8 sm:left-10 animate-fade">
          {caption}
        </p>
      </div>
    </div>
  );
}

/** Verschiebt den Inhalt beim Scrollen langsamer als die Seite (Tiefenwirkung) */
export function Parallax({ children, speed = 0.35, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = el.parentElement!.getBoundingClientRect().top;
      el.style.transform = `translate3d(0, ${-top * speed}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Text, dessen Wörter beim Scrollen nacheinander aufleuchten */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("span[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const lit = progress * spans.length * 1.15;
      spans.forEach((s, i) => (s.style.opacity = String(0.14 + 0.86 * Math.min(1, Math.max(0, lit - i)))));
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
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w="" className="transition-opacity duration-300" style={{ opacity: 0.14 }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
