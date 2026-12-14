import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui";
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
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-28">
        <div className="pointer-events-none absolute -top-40 left-[30%] h-[26rem] w-[26rem] rounded-full bg-lime/15 blur-[120px]" />
        <div className="container-x relative grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h1 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tight sm:text-8xl animate-rise">
              {about.title}
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-paper/85 sm:text-2xl">{about.lead}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-mute">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <PhotoPlaceholder className="mx-auto w-full max-w-md lg:sticky lg:top-28" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/50 py-20 sm:py-28">
        <div className="container-x">
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">Darum mit mir.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <div key={v.title} className="rounded-3xl border border-line bg-ink p-7">
                <span className="font-mono text-xs text-lime">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-line pt-10">
            {about.facts.map((f) => (
              <div key={f.label}>
                <p className="font-display text-4xl font-extrabold text-lime sm:text-7xl">{f.value}</p>
                <p className="mt-2 text-sm text-mute">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
