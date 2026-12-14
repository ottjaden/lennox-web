import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero, SectionHeading } from "@/components/ui";
import { PricingCards } from "@/components/PricingCards";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Preise",
  description: "Website ab CHF 99.– einmalig und CHF 20.– pro Jahr Hosting. Web-Apps und Apps auf Anfrage.",
};

export default function PreisePage() {
  const { pricing } = site;
  return (
    <>
      <PageHero eyebrow={pricing.eyebrow} title={pricing.title} lead={pricing.lead} />
      <section className="container-x">
        <PricingCards />
        <div className="mt-5 rounded-3xl border border-line bg-ink-2 p-7 sm:p-9">
          <h3 className="font-display text-xl font-bold">{pricing.extras.title}</h3>
          <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {pricing.extras.items.map((x) => (
              <div key={x.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <dt className="text-paper/85">{x.name}</dt>
                <dd className="shrink-0 font-mono text-sm text-lime">{x.price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="faq" className="container-x py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Häufige Fragen." lead="Deine Frage ist nicht dabei? Schreib mir einfach." />
          <Faq />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
