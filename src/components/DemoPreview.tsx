import Image from "next/image";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/fraunces";
import "@fontsource/bebas-neue";
import strand from "@/assets/reisen/strand.jpg";

/** Kleine Miniaturen der Demo-Websites für die Karten. */
export function DemoPreview({ theme }: { theme: "sole" | "rapido" | "weitblick" | "strike" }) {
  if (theme === "sole") return <OsloPreview />;
  if (theme === "rapido") return <MailandPreview />;
  if (theme === "weitblick") return <LissabonPreview />;
  return <TokioPreview />;
}

function OsloPreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#fcfbf8] px-6 text-[#22201c]">
      <div className="flex items-center justify-between border-b border-[#22201c]/10 py-3 text-[10px]">
        <span className="font-playfair text-[13px]">Trattoria Sole</span>
        <span className="hidden gap-3 text-[#22201c]/60 sm:flex"><span>Speisekarte</span><span>Zeiten</span><span>Reservieren</span></span>
      </div>
      <p className="mt-[9%] text-[9px] text-[#22201c]/55">Italienisches Restaurant in Aarau</p>
      <p className="mt-1.5 font-playfair text-[2rem] leading-none sm:text-[2.3rem]">Trattoria Sole</p>
      <div className="mt-4 flex gap-1.5">
        <span className="rounded-[3px] bg-[#22201c] px-2.5 py-1.5 text-[8px] text-white">Tisch reservieren</span>
        <span className="rounded-[3px] border border-[#22201c]/20 px-2.5 py-1.5 text-[8px]">Speisekarte</span>
      </div>
      <div className="mt-[8%] grid grid-cols-2 gap-6 border-t border-[#22201c]/10 pt-3">
        {[["Bruschetta", "12.50"], ["Tagliatelle al ragù", "26.–"], ["Burrata", "19.50"], ["Tiramisù", "11.–"]].map(([n, p]) => (
          <div key={n} className="flex justify-between text-[9px]">
            <span>{n}</span>
            <span className="text-[#22201c]/60">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MailandPreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#fff4dc] font-fredoka text-[#1f1a17]">
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="rounded-full bg-[#ff4b2b] px-2.5 py-1 text-[10px] font-semibold text-white shadow-[2px_2px_0_#1f1a17]">rapido!</span>
        <span className="rounded-full bg-[#1f1a17] px-2.5 py-1 text-[9px] text-white">Warenkorb · 3</span>
      </div>
      <div className="relative px-5 pt-[9%]">
        <p className="text-[1.9rem] leading-[0.95] font-semibold sm:text-[2.3rem]">
          Heisse Pizza.
          <br />
          <span className="text-[#ff4b2b]">Schnell</span> da.
        </p>
        <div className="mt-3 inline-flex items-center gap-1 rounded-full border-2 border-[#1f1a17] bg-white px-2 py-1 text-[9px]">
          PLZ <span className="rounded-full bg-[#2fbf71] px-1.5 text-white">5000 ✓</span>
        </div>
      </div>
      <svg viewBox="0 0 100 100" className="absolute right-[-8%] bottom-[-10%] h-[70%] animate-[spin_30s_linear_infinite]" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="#f0b552" stroke="#1f1a17" strokeWidth="2" />
        <circle cx="50" cy="50" r="41" fill="#e84a2a" />
        <circle cx="50" cy="50" r="38" fill="#ffd66b" opacity=".45" />
        {[[35, 32], [62, 30], [50, 52], [30, 60], [66, 62], [48, 74]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#fff7e0" />
        ))}
        {[[42, 42], [58, 45], [40, 70], [60, 74]].map(([x, y]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="3.5" ry="2" fill="#3f8f3a" />
        ))}
      </svg>
    </div>
  );
}

function LissabonPreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#0e1615]">
      <Image src={strand} alt="" fill placeholder="blur" sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,15,0.35),transparent_30%,transparent_45%,rgba(10,16,15,0.75))]" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 text-white">
        <span className="font-fraunces text-[13px] font-light">Weitblick.</span>
        <span className="rounded-full border border-white/80 px-2 py-0.5 text-[8px]">Anfragen</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 px-5 pb-4 text-white">
        <p className="text-[7px] uppercase tracking-[0.3em] text-white/80">Reisebüro in Aarau · seit 1999</p>
        <p className="font-fraunces text-[4.6rem] leading-[0.86] font-light tracking-[-0.055em] sm:text-[5.4rem]">Weitblick</p>
        <p className="mt-2 border-t border-white/30 pt-2 text-[9px]">
          Die schönsten Orte der Welt. <em className="font-fraunces text-[#f6c3a5]">Persönlich geplant.</em>
        </p>
      </div>
    </div>
  );
}

function TokioPreview() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#0d0d0d] text-[#f2f2ee]">
      <div className="absolute right-[-14%] top-[14%] aspect-square w-[52%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffb08f_0%,#ff5a1f_35%,#b8340a_75%,#6e1e05_100%)]">
        <span className="absolute left-[38%] top-[26%] h-[9%] w-[9%] rounded-full bg-black/60" />
        <span className="absolute left-[54%] top-[24%] h-[9%] w-[9%] rounded-full bg-black/60" />
        <span className="absolute left-[47%] top-[40%] h-[10%] w-[10%] rounded-full bg-black/60" />
      </div>
      <div className="relative flex items-center justify-between px-5 pt-4 font-bebas text-sm tracking-wide">
        <span>
          Strike<span className="text-[#ff5a1f]">/</span>Arena
        </span>
        <span className="rounded-full bg-[#ff5a1f] px-2.5 py-0.5 font-sans text-[8px] font-semibold text-white">Bahn buchen</span>
      </div>
      <p className="relative px-5 pt-[6%] font-bebas text-[4.2rem] leading-[0.8] sm:text-[5rem]">
        Strike
        <br />
        <span className="text-transparent [-webkit-text-stroke:1.5px_#f2f2ee]">Arena</span>
      </p>
      <div className="absolute inset-x-0 bottom-[8%] -rotate-2 bg-[#ff5a1f] py-1.5 font-bebas text-sm whitespace-nowrap text-[#0d0d0d]">
        &nbsp;12 Bahnen ● Schwarzlicht ● Cocktails ● Mini-Game ● Events ●
      </div>
    </div>
  );
}
