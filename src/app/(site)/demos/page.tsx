import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Em, PageHero } from "@/components/ui";
import { DemoGrid } from "@/components/DemoGrid";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Beispiele",
  description: "Demo-Websites für Restaurant, Lieferdienst und Bowlingcenter, gebaut von Lennox Studio.",
};

export default function DemosPage() {
  return (
    <>
      <PageHero
        label="Beispiele"
        title={<>Vier Stile. <Em>Dein Betrieb.</Em></>}
        lead={`Jeder Stil ist nach einer Stadt benannt und hat seinen eigenen Charakter: Oslo ist schlicht, Mailand mutig, Lissabon bildstark und Tokio interaktiv. Klick auf ein Beispiel, es öffnet sich direkt hier. Probier alles aus, vom Warenkorb bis zum Bowling-Game. Bei ${site.name} wählst du den Stil, der zu deinem Betrieb passt.`}
      />
      <section className="container-x pb-24">
        <DemoGrid
          detailed
          extra={
            <div className="flex flex-col justify-center rounded-xl border border-dashed border-fg/25 p-8 sm:p-12">
              <p className="text-sm text-muted">Dein Betrieb</p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Deine Branche fehlt?</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                Bar, Café, Coiffeur, Fitnessstudio oder Hofladen: Ich baue dir ein Design, das genau zu deinem Betrieb passt.
              </p>
            </div>
          }
        />
      </section>
      <CtaBand />
    </>
  );
}
