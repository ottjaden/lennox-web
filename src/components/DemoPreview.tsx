import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/fredoka";
import "@fontsource/bebas-neue";

/** Kleine CSS-Miniaturen der Demo-Websites, ganz ohne Bilder. */
export function DemoPreview({ theme }: { theme: "sole" | "rapido" | "strike" }) {
  if (theme === "sole") return <SolePreview />;
  if (theme === "rapido") return <RapidoPreview />;
  return <StrikePreview />;
}

function SolePreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#f6efe3] text-[#3b2a1e]">
      <div className="flex items-center justify-between px-5 pt-4 text-[9px] uppercase tracking-[0.2em]">
        <span className="font-playfair text-sm normal-case tracking-normal italic">Sole</span>
        <span className="hidden gap-3 sm:flex"><span>Menu</span><span>Reservieren</span><span>Kontakt</span></span>
      </div>
      <div className="absolute right-[-12%] top-[18%] h-[62%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffd27a,#e9883e_55%,#b8532b)] opacity-90" />
      <div className="relative px-5 pt-[12%]">
        <p className="text-[9px] uppercase tracking-[0.3em] text-[#b8532b]">Cucina italiana · Aarau</p>
        <p className="mt-2 font-playfair text-[2rem] leading-[0.95] sm:text-[2.4rem]">
          Trattoria<br /><em className="text-[#b8532b]">Sole</em>
        </p>
        <span className="mt-4 inline-block rounded-full bg-[#3b2a1e] px-3 py-1.5 text-[9px] text-[#f6efe3]">Tisch reservieren</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-1.5 p-3">
        {["#c9693a", "#7d8b4e", "#e3b45c"].map((c) => (
          <div key={c} className="h-10 rounded" style={{ background: `linear-gradient(135deg, ${c}, #3b2a1e)` }} />
        ))}
      </div>
    </div>
  );
}

function RapidoPreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#fff4dc] font-fredoka text-[#1f1a17]">
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="rounded-full bg-[#ff4b2b] px-2.5 py-1 text-[10px] font-semibold text-white">rapido!</span>
        <span className="rounded-full bg-[#1f1a17] px-2.5 py-1 text-[9px] text-white">🛒 3 · CHF 54.–</span>
      </div>
      <div className="relative px-5 pt-[9%]">
        <p className="text-[1.9rem] leading-[0.95] font-semibold sm:text-[2.3rem]">
          Heisse Pizza.<br /><span className="text-[#ff4b2b]">Schnell</span> da.
        </p>
        <div className="mt-3 inline-flex items-center gap-1 rounded-full border-2 border-[#1f1a17] bg-white px-2 py-1 text-[9px]">
          📍 PLZ <span className="rounded-full bg-[#2fbf71] px-1.5 text-white">5000 ✓</span>
        </div>
      </div>
      <svg viewBox="0 0 100 100" className="absolute right-[-8%] bottom-[-10%] h-[70%] animate-[spin_30s_linear_infinite]">
        <circle cx="50" cy="50" r="48" fill="#f0b552" />
        <circle cx="50" cy="50" r="41" fill="#e84a2a" />
        <circle cx="50" cy="50" r="38" fill="#ffd66b" opacity=".55" />
        {[[35, 32], [62, 30], [50, 52], [30, 60], [66, 62], [48, 74]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#b3261e" />
        ))}
        {[[42, 42], [58, 45], [40, 70], [60, 74]].map(([x, y]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="3.5" ry="2" fill="#3f8f3a" />
        ))}
      </svg>
    </div>
  );
}

function StrikePreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#07040f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#ff2bd640,transparent_60%),radial-gradient(ellipse_at_80%_0%,#22e6ff30,transparent_50%)]" />
      <svg viewBox="0 0 400 300" className="absolute inset-x-0 bottom-0 h-[55%] w-full opacity-70" preserveAspectRatio="none">
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <line key={i} x1={200 + i * 14} y1="0" x2={200 + i * 110} y2="300" stroke={i % 2 ? "#22e6ff" : "#ff2bd6"} strokeWidth="1.2" />
        ))}
      </svg>
      <div className="relative flex items-center justify-between px-5 pt-4 font-bebas text-sm tracking-widest">
        <span className="text-[#22e6ff] [text-shadow:0_0_8px_#22e6ff]">STRIKE</span>
        <span className="rounded border border-[#ff2bd6] px-2 text-[10px] text-[#ff2bd6]">BAHN BUCHEN</span>
      </div>
      <div className="relative px-5 pt-[8%] text-center">
        <p className="font-bebas text-[3rem] leading-[0.85] tracking-wide text-[#ff2bd6] [text-shadow:0_0_12px_#ff2bd6,0_0_32px_#ff2bd680] sm:text-[3.6rem]">
          Strike<br />Arena
        </p>
        <p className="mt-2 text-[9px] uppercase tracking-[0.35em] text-[#22e6ff]">Bowling · Bar · Party</p>
      </div>
    </div>
  );
}
