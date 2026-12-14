"use client";

import { useEffect, useRef } from "react";

/**
 * Kleiner blauer Kreis, der dem Mauszeiger leicht verzögert folgt.
 * Über Links und Buttons wird er grösser. Auf Touch-Geräten ausgeblendet.
 */
export function CursorFollower({ color = "#2f6bff" }: { color?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, tx = 0, ty = 0;
    let scale = 1, targetScale = 1;
    let shown = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
        el.style.opacity = "1";
      }
      const t = e.target as Element | null;
      targetScale = t?.closest("a, button, input, select, textarea, label, summary, [role='tab'], [data-cursor='grow']") ? 2.4 : 1;
    };
    const onLeave = () => {
      shown = false;
      el.style.opacity = "0";
    };
    const onDown = () => (scale *= 0.7);

    const loop = () => {
      x += (tx - x) * 0.17;
      y += (ty - y) * 0.17;
      scale += (targetScale - scale) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] h-4 w-4 rounded-full opacity-0 transition-opacity duration-300"
      style={{ background: `${color}33`, border: `1.5px solid ${color}` }}
    />
  );
}
