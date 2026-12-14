import Link from "next/link";
import type { Demo } from "@/lib/site";
import { BrowserFrame } from "./BrowserFrame";
import { DemoPreview } from "./DemoPreview";
import { Arrow } from "./ui";

export function DemoCard({ demo, index, detailed = false }: { demo: Demo; index: number; detailed?: boolean }) {
  return (
    <Link href={`/demos/${demo.slug}`} className="group block">
      <BrowserFrame
        url={demo.url}
        className="transition-all duration-500 group-hover:-translate-y-2 group-hover:border-lime/40 group-hover:shadow-[0_30px_80px_-30px_rgba(212,255,58,0.35)]"
      >
        <div className="transition-transform duration-700 group-hover:scale-[1.03]">
          <DemoPreview theme={demo.theme} />
        </div>
      </BrowserFrame>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-mute">
            0{index + 1} · {demo.type}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">{demo.name}</h3>
          {detailed && <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">{demo.description}</p>}
          {detailed && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {demo.features.map((f) => (
                <li key={f} className="rounded-full border border-line px-3 py-1 text-xs text-paper/80">{f}</li>
              ))}
            </ul>
          )}
        </div>
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
          <Arrow className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
        </span>
      </div>
    </Link>
  );
}
