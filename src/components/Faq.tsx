import { site } from "@/lib/site";

export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {site.faq.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
            <span className="font-display text-lg font-medium tracking-[-0.01em] sm:text-xl">{item.q}</span>
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-open:border-fg group-open:bg-fg group-open:text-bg">
              <span className="absolute h-px w-3 bg-current" />
              <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pr-12 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
