import Link from "next/link";
import { site } from "@/lib/site";
import { Check } from "./ui";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr]">
      {site.pricing.plans.map((plan) => {
        const hl = plan.highlight;
        const features = compact ? plan.features.slice(0, 4) : plan.features;
        const onRequest = plan.price.includes("Anfrage");
        return (
          <div
            key={plan.id}
            className={`flex flex-col rounded-2xl p-7 sm:p-9 ${hl ? "bg-dark text-bg" : "border border-line bg-card"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{plan.name}</h3>
              {plan.badge && <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">{plan.badge}</span>}
            </div>
            <p className={`mt-2 lg:min-h-12 ${hl ? "text-bg/65" : "text-muted"}`}>{plan.tagline}</p>

            <div className={`mt-8 border-t pt-8 ${hl ? "border-bg/15" : "border-line"}`}>
              {onRequest ? (
                <p className="font-serif text-5xl italic sm:text-6xl">{plan.price}</p>
              ) : (
                <p className="flex items-baseline gap-2">
                  <span className="text-lg">CHF</span>
                  <span className="font-display text-7xl font-semibold leading-none tracking-[-0.05em] sm:text-8xl">{plan.price}</span>
                  <span className={hl ? "text-bg/65" : "text-muted"}>{plan.priceNote}</span>
                </p>
              )}
              <p className={`mt-3 ${hl ? "text-bg" : "text-muted"}`}>
                {hl ? <span className="underline decoration-accent decoration-2 underline-offset-4">{plan.recurring}</span> : plan.recurring}
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex gap-3 leading-snug">
                  <Check className={`mt-0.5 h-5 w-5 shrink-0 ${hl ? "text-accent" : "text-fg/50"}`} />
                  <span className={hl ? "text-bg/90" : "text-fg/85"}>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10">
              <Link
                href={`/kontakt?projekt=${plan.id}`}
                className={`flex items-center justify-center rounded-full px-6 py-3.5 font-medium transition-colors ${
                  hl ? "bg-accent text-white hover:bg-bg hover:text-fg" : "border border-fg/20 hover:border-fg"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
