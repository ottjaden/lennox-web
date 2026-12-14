import type { Metadata } from "next";
import { demos, site } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { DemoCard } from "@/components/DemoCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Beispiele",
  description: "Demo-Websites für Restaurant, Lieferdienst und Bowlingcenter, gebaut von Lennox Studio.",
};

export default function DemosPage() {
  return (
    <>
      <PageHero
        eyebrow="Beispiele"
        title="Echte Designs. Echte Funktionen."
        lead={`Jede Demo hat ihr eigenes Design, als wäre es die Website eines echten Betriebs. Öffne sie auf dem Handy und probier alles aus: Reservation, Warenkorb, Bahnbuchung. Genau so könnte deine Website bei ${site.name} aussehen.`}
      />
      <section className="container-x pb-12">
        <div className="grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
          {demos.map((d, i) => (
            <DemoCard key={d.slug} demo={d} index={i} detailed />
          ))}
          <div className="flex flex-col justify-center rounded-3xl border border-dashed border-line p-8 sm:p-12">
            <p className="font-mono text-xs text-mute">04 · Dein Betrieb</p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Deine Branche fehlt?</h3>
            <p className="mt-4 max-w-sm leading-relaxed text-mute">
              Bar, Café, Coiffeur, Fitnessstudio oder Hofladen: Ich baue dir ein Design, das genau zu deinem Betrieb passt.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
