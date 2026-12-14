import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Label } from "@/components/ui";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Über mich",
  description: "Lennox, junger Webentwickler aus dem Aargau: persönlicher Ansprechpartner, schnelle Umsetzung, faire Preise.",
};

export default function UeberMichPage() {
  const { about } = site;
  return (
    <>
      <section className="pt-32 pb-20 sm:pt-44 sm:pb-28">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Label>{about.eyebrow}</Label>
            <h1 className="font-display text-6xl leading-[0.95] font-semibold tracking-[-0.045em] sm:text-8xl animate-rise">
              Hoi, ich bin <em className="font-serif font-normal italic tracking-normal">Lennox.</em>
            </h1>
            <p className="mt-8 text-xl leading-relaxed sm:text-2xl">{about.lead}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <PhotoPlaceholder className="mx-auto w-full max-w-sm lg:sticky lg:top-28" />
        </div>
      </section>

      <section className="border-y border-line bg-card py-20 sm:py-28">
        <div className="container-x">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Darum <em className="font-serif font-normal italic tracking-normal">mit mir.</em>
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {about.values.map((v, i) => (
              <div key={v.title} className="border-t border-fg pt-6">
                <span className="font-serif text-3xl italic">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
          <dl className="mt-20 grid grid-cols-3 gap-4 border-t border-line pt-10">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-7xl">{f.value}</dt>
                <dd className="mt-2 text-sm text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className="pt-20 sm:pt-28">
        <CtaBand />
      </div>
    </>
  );
}
