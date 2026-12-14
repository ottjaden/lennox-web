import { site } from "@/lib/site";
import { ButtonLink, Em } from "./ui";

export function CtaBand() {
  const { lead } = site.home.finalCta;
  return (
    <section className="container-x pb-20 sm:pb-28">
      <div className="rounded-2xl bg-dark px-6 py-16 text-bg sm:px-14 sm:py-24">
        <h2 className="max-w-3xl font-display text-[2.6rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
          Bereit für deine <Em>neue</Em> Website?
        </h2>
        <p className="mt-6 max-w-xl text-lg text-bg/65">{lead}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/kontakt" variant="accent">{site.cta.primary}</ButtonLink>
          <a href={`tel:${site.contact.phoneHref}`} className="inline-flex items-center justify-center px-6 py-3.5 text-bg/80 underline-offset-4 hover:text-bg hover:underline">
            oder anrufen: {site.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
