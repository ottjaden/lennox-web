"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Mini-Bowling im Browser (Draufsicht).
 * Steuerung: Kugel nach hinten ziehen und loslassen, wie eine Steinschleuder.
 * 5 Frames à 2 Würfe, einfache Physik mit Kollisionen zwischen Kugel und Pins.
 */

const W = 360;
const H = 540;
const LANE_L = 70;
const LANE_R = 290;
const BALL_R = 13;
const PIN_R = 8.5;
const START = { x: (LANE_L + LANE_R) / 2, y: 470 };
const FRAMES = 5;
const ORANGE = "#ff5a1f";

type Body = { x: number; y: number; vx: number; vy: number; r: number; m: number };
type Pin = Body & { down: boolean; out: boolean; fall: number };
type Phase = "aim" | "rolling" | "result" | "over";

function rackPins(): Pin[] {
  const pins: Pin[] = [];
  const cx = (LANE_L + LANE_R) / 2;
  const headY = 150;
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i <= row; i++) {
      pins.push({
        x: cx + (i - row / 2) * 27,
        y: headY - row * 24,
        vx: 0, vy: 0, r: PIN_R, m: 1,
        down: false, out: false, fall: 0,
      });
    }
  }
  return pins;
}

function collide(a: Body, b: Body) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const min = a.r + b.r;
  if (dist === 0 || dist >= min) return false;
  const nx = dx / dist;
  const ny = dy / dist;
  // Überlappung auflösen
  const overlap = min - dist;
  const total = a.m + b.m;
  a.x -= nx * overlap * (b.m / total);
  a.y -= ny * overlap * (b.m / total);
  b.x += nx * overlap * (a.m / total);
  b.y += ny * overlap * (a.m / total);
  // Impuls
  const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (rv > 0) return true;
  const e = 0.85;
  const j = (-(1 + e) * rv) / (1 / a.m + 1 / b.m);
  a.vx -= (j / a.m) * nx;
  a.vy -= (j / a.m) * ny;
  b.vx += (j / b.m) * nx;
  b.vy += (j / b.m) * ny;
  return true;
}

export function BowlingGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({
    ball: { ...START, vx: 0, vy: 0, r: BALL_R, m: 7 } as Body & { gutter: boolean },
    pins: rackPins(),
    drag: null as null | { x: number; y: number },
    time: 0,
  });
  const [phase, setPhase] = useState<Phase>("aim");
  const [frame, setFrame] = useState(0);
  const [roll, setRoll] = useState(0);
  const [scores, setScores] = useState<number[][]>([]);
  const [message, setMessage] = useState("");
  const [best, setBest] = useState<number | null>(null);
  const phaseRef = useRef<Phase>("aim");
  phaseRef.current = phase;

  const total = scores.reduce((s, f) => s + f.reduce((a, b) => a + b, 0), 0);

  useEffect(() => {
    const b = Number(localStorage.getItem("strike-best"));
    if (b) setBest(b);
  }, []);

  const resetBall = () => {
    const s = state.current;
    s.ball = { ...START, vx: 0, vy: 0, r: BALL_R, m: 7, gutter: false };
    s.time = 0;
  };

  const newGame = () => {
    state.current.pins = rackPins();
    resetBall();
    setScores([]);
    setFrame(0);
    setRoll(0);
    setMessage("");
    setPhase("aim");
  };

  /** Wurf ausgewertet */
  const finishRoll = useCallback(() => {
    const s = state.current;
    const standingBefore = s.pins.filter((p) => !p.out).length;
    s.pins.forEach((p) => {
      if (p.down) p.out = true;
    });
    const standing = s.pins.filter((p) => !p.out).length;
    const knocked = standingBefore - standing;

    setScores((prev) => {
      const next = prev.map((f) => [...f]);
      if (!next[frame]) next[frame] = [];
      next[frame].push(knocked);
      return next;
    });

    let msg = knocked === 0 ? (s.ball.x < LANE_L || s.ball.x > LANE_R ? "Rinne!" : "Daneben!") : `${knocked} ${knocked === 1 ? "Pin" : "Pins"}`;
    let frameDone = roll === 1;
    if (standing === 0) {
      msg = roll === 0 ? "STRIKE!" : "SPARE!";
      frameDone = true;
    }
    setMessage(msg);
    setPhase("result");

    window.setTimeout(() => {
      if (frameDone) {
        if (frame + 1 >= FRAMES) {
          setPhase("over");
          return;
        }
        s.pins = rackPins();
        setFrame((f) => f + 1);
        setRoll(0);
      } else {
        setRoll(1);
      }
      resetBall();
      setMessage("");
      setPhase("aim");
    }, 1300);
  }, [frame, roll]);

  // Bestwert speichern
  useEffect(() => {
    if (phase !== "over") return;
    if (best === null || total > best) {
      setBest(total);
      localStorage.setItem("strike-best", String(total));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Physik + Zeichnen
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let raf = 0;
    let last = performance.now();
    let finished = false;

    const step = (dt: number) => {
      const s = state.current;
      const b = s.ball;
      s.time += dt;
      const sub = 6;
      const h = dt / sub;
      for (let k = 0; k < sub; k++) {
        b.x += b.vx * h;
        b.y += b.vy * h;
        // Rinne
        if (!b.gutter && (b.x - b.r < LANE_L - 4 || b.x + b.r > LANE_R + 4)) {
          b.gutter = true;
          b.x = b.x < (LANE_L + LANE_R) / 2 ? LANE_L - 16 : LANE_R + 16;
          b.vx = 0;
        }
        for (const p of s.pins) {
          if (p.out) continue;
          p.x += p.vx * h;
          p.y += p.vy * h;
          const damp = Math.exp(-2.4 * h);
          p.vx *= damp;
          p.vy *= damp;
          if (p.x < LANE_L || p.x > LANE_R || p.y < 20) {
            p.down = true;
          }
        }
        if (!b.gutter) {
          for (const p of s.pins) {
            if (p.out) continue;
            if (collide(b, p)) p.down = true;
          }
        }
        for (let i = 0; i < s.pins.length; i++) {
          for (let j = i + 1; j < s.pins.length; j++) {
            const a = s.pins[i];
            const c = s.pins[j];
            if (a.out || c.out) continue;
            if (collide(a, c)) {
              if (Math.hypot(a.vx, a.vy) > 25) c.down = true;
              if (Math.hypot(c.vx, c.vy) > 25) a.down = true;
            }
          }
        }
      }
      for (const p of s.pins) if (p.down) p.fall = Math.min(1, p.fall + dt * 3);

      const ballGone = b.y < -40 || Math.hypot(b.vx, b.vy) < 8;
      const pinsStill = s.pins.every((p) => p.out || Math.hypot(p.vx, p.vy) < 6);
      if ((ballGone && pinsStill) || s.time > 5) return true;
      return false;
    };

    const draw = () => {
      const s = state.current;
      ctx.clearRect(0, 0, W, H);
      // Hintergrund & Rinnen
      ctx.fillStyle = "#0d0d0d";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(LANE_L - 32, 0, 32, H);
      ctx.fillRect(LANE_R, 0, 32, H);
      // Bahn
      const g = ctx.createLinearGradient(LANE_L, 0, LANE_R, 0);
      g.addColorStop(0, "#d9c3a0");
      g.addColorStop(0.5, "#e8d6b6");
      g.addColorStop(1, "#d9c3a0");
      ctx.fillStyle = g;
      ctx.fillRect(LANE_L, 0, LANE_R - LANE_L, H);
      // Holzbretter
      ctx.strokeStyle = "rgba(120,90,50,0.12)";
      ctx.lineWidth = 1;
      for (let x = LANE_L; x <= LANE_R; x += 11) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      // Foul-Linie & Pfeile
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(LANE_L, 420, LANE_R - LANE_L, 3);
      ctx.fillStyle = ORANGE;
      for (let i = 0; i < 7; i++) {
        const x = LANE_L + 22 + i * 29.5;
        const y = 320 - Math.abs(i - 3) * 10;
        ctx.beginPath();
        ctx.moveTo(x, y - 9);
        ctx.lineTo(x - 5, y + 5);
        ctx.lineTo(x + 5, y + 5);
        ctx.closePath();
        ctx.fill();
      }
      // Pins
      for (const p of s.pins) {
        if (p.out) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = 1 - p.fall * 0.55;
        ctx.scale(1 + p.fall * 0.5, 1 - p.fall * 0.35);
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.beginPath();
        ctx.arc(2, 3, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ORANGE;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, p.r - 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      // Ziel-Linie beim Ziehen
      const b = s.ball;
      if (s.drag && phaseRef.current === "aim") {
        const dx = START.x - s.drag.x;
        const dy = START.y - s.drag.y;
        const len = Math.min(Math.hypot(dx, dy), 120);
        const ang = Math.atan2(dy, dx);
        ctx.strokeStyle = "rgba(13,13,13,0.55)";
        ctx.setLineDash([6, 8]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + Math.cos(ang) * (80 + len * 2.4), b.y + Math.sin(ang) * (80 + len * 2.4));
        ctx.stroke();
        ctx.setLineDash([]);
        // Kraft-Anzeige
        ctx.fillStyle = "rgba(13,13,13,0.15)";
        ctx.fillRect(LANE_R + 8, 330, 16, 120);
        ctx.fillStyle = ORANGE;
        ctx.fillRect(LANE_R + 8, 450 - len, 16, len);
      }
      // Kugel
      ctx.save();
      ctx.translate(b.x, b.y);
      const bg = ctx.createRadialGradient(-4, -5, 2, 0, 0, b.r);
      bg.addColorStop(0, "#ff8a5c");
      bg.addColorStop(1, "#d63d0b");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      for (const [hx, hy] of [[-3, -4], [3, -4], [0, 3]]) {
        ctx.beginPath();
        ctx.arc(hx, hy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      if (phaseRef.current === "aim" && !s.drag) {
        ctx.fillStyle = "rgba(13,13,13,0.6)";
        ctx.font = "600 13px 'Space Grotesk Variable', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Kugel nach unten ziehen & loslassen", (LANE_L + LANE_R) / 2, 512);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (phaseRef.current === "rolling" && !finished) {
        if (step(dt)) {
          finished = true;
          finishRollRef.current();
        }
      }
      if (phaseRef.current !== "rolling") finished = false;
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const finishRollRef = useRef(finishRoll);
  finishRollRef.current = finishRoll;

  const toLocal = (e: React.PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H };
  };

  const onDown = (e: React.PointerEvent) => {
    if (phase !== "aim") return;
    const p = toLocal(e);
    if (Math.hypot(p.x - START.x, p.y - START.y) > 70) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    state.current.drag = p;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!state.current.drag) return;
    state.current.drag = toLocal(e);
  };
  const onUp = () => {
    const s = state.current;
    if (!s.drag) return;
    const dx = START.x - s.drag.x;
    const dy = START.y - s.drag.y;
    s.drag = null;
    const len = Math.min(Math.hypot(dx, dy), 120);
    if (len < 18 || dy > -5) return; // nur nach vorne werfen
    const speed = 260 + (len / 120) * 640;
    const ang = Math.atan2(dy, dx);
    s.ball.vx = Math.cos(ang) * speed;
    s.ball.vy = Math.sin(ang) * speed;
    s.time = 0;
    setPhase("rolling");
  };

  return (
    <div className="grid items-start gap-8 md:grid-cols-[auto_1fr] md:gap-12">
      <div className="relative mx-auto w-full max-w-[360px]">
        <canvas
          ref={canvasRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          data-cursor="grow"
          className="block aspect-[360/540] w-full touch-none select-none rounded-2xl"
          aria-label="Bowling-Spiel: Kugel nach unten ziehen und loslassen"
        />
        {message && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="animate-rise font-bebas text-6xl tracking-wide text-[#0d0d0d] drop-shadow-[0_2px_0_#fff]">{message}</span>
          </div>
        )}
        {phase === "over" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#0d0d0d]/85 text-center text-white backdrop-blur-sm">
            <p className="text-sm uppercase tracking-[0.25em] text-white/60">Dein Ergebnis</p>
            <p className="font-bebas text-8xl leading-none text-[#ff5a1f]">{total}</p>
            <p className="text-white/60">von 50 möglichen Pins</p>
            <button onClick={newGame} className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-[#0d0d0d] hover:bg-[#ff5a1f] hover:text-white">
              Nochmals spielen
            </button>
          </div>
        )}
      </div>

      {/* Anzeigetafel */}
      <div>
        <div className="grid grid-cols-5 overflow-hidden rounded-xl border border-white/15 text-center">
          {Array.from({ length: FRAMES }).map((_, i) => {
            const f = scores[i] ?? [];
            const strike = f[0] === 10;
            const spare = !strike && f.length === 2 && f[0] + f[1] === 10;
            return (
              <div key={i} className={`border-white/15 ${i > 0 ? "border-l" : ""} ${i === frame && phase !== "over" ? "bg-white/10" : ""}`}>
                <p className="border-b border-white/15 py-1.5 text-xs text-white/50">{i + 1}</p>
                <p className="py-2 font-bebas text-xl tracking-wider">
                  {strike ? "X" : f.length === 0 ? "–" : `${f[0]}${f.length > 1 ? (spare ? " /" : ` ${f[1]}`) : ""}`}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-sm text-white/50">Total</p>
            <p className="font-bebas text-7xl leading-none">{total}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/50">Dein Rekord</p>
            <p className="font-bebas text-4xl leading-none text-[#ff5a1f]">{best ?? "–"}</p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-white/55">
          Frame {Math.min(frame + 1, FRAMES)} von {FRAMES} · Wurf {roll + 1}. Zieh die Kugel nach unten, ziel mit der Richtung und lass los. Je weiter du ziehst, desto schneller rollt sie.
        </p>
        <button onClick={newGame} className="mt-4 text-sm text-white/60 underline underline-offset-4 hover:text-white">
          Neues Spiel
        </button>
      </div>
    </div>
  );
}
