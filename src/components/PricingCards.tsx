import Link from "next/link";
import { site } from "@/lib/site";
import { Check } from "./ui";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr_1fr]">
      {site.pricing.plans.map((plan) => {
        const hl = plan.highlight;
        const features = compact ? plan.features.slice(0, 4) : plan.features;
        return (
          <div
            key={plan.id}
            className={`relative flex flex-col overflow-hidden rounded-3xl p-7 sm:p-9 ${
              hl ? "bg-lime text-ink" : "border border-line bg-ink-2"
            }`}
          >
            {hl && (
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-ink/[0.06]" />
            )}
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              {plan.badge && (
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-lime">{plan.badge}</span>
              )}
            </div>
            <p className={`mt-2 text-sm lg:min-h-10 ${hl ? "text-ink/70" : "text-mute"}`}>{plan.tagline}</p>

            <div className="mt-8">
              {plan.price.includes("Anfrage") ? (
                <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{plan.price}</p>
              ) : (
                <p className="flex items-baseline gap-2">
                  <span className="text-lg font-semibold">CHF</span>
                  <span className="font-display text-7xl font-extrabold leading-none tracking-tighter sm:text-8xl">
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium">{plan.priceNote}</span>
                </p>
              )}
              <p
                className={`mt-3 inline-block rounded-full py-1 text-sm font-medium ${
                  hl ? "bg-ink px-3 text-lime" : "text-mute"
                }`}
              >
                {plan.recurring}
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-snug">
                  <Check className={`mt-0.5 h-5 w-5 shrink-0 ${hl ? "text-ink" : "text-lime"}`} />
                  <span className={hl ? "" : "text-paper/85"}>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10">
              <Link
                href={`/kontakt?projekt=${plan.id}`}
                className={`flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${
                  hl ? "bg-ink text-paper hover:bg-ink-3" : "border border-line hover:border-lime hover:text-lime"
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
