import { site } from "@/lib/site";

export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {site.faq.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
            <span className="font-display text-lg font-semibold sm:text-xl">{item.q}</span>
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-open:border-lime group-open:bg-lime group-open:text-ink">
              <span className="absolute h-0.5 w-3.5 bg-current" />
              <span className="absolute h-3.5 w-0.5 bg-current transition-transform duration-300 group-open:rotate-90" />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pr-12 leading-relaxed text-mute">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
