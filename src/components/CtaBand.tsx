import { site } from "@/lib/site";
import { ButtonLink } from "./ui";

export function CtaBand() {
  const { title, lead } = site.home.finalCta;
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-lime px-6 py-16 text-ink sm:px-14 sm:py-24">
        <svg viewBox="0 0 400 400" className="pointer-events-none absolute -bottom-16 right-0 hidden h-[24rem] w-[24rem] opacity-[0.08] md:block" aria-hidden="true">
          <path d="M120 40h70v200h130v70H120z" fill="currentColor" />
        </svg>
        <h2 className="relative max-w-3xl font-display text-[2.6rem] leading-[0.92] font-extrabold tracking-tight text-balance sm:text-7xl">
          {title}
        </h2>
        <p className="relative mt-6 max-w-xl text-lg text-ink/75">{lead}</p>
        <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/kontakt" variant="dark">{site.cta.primary}</ButtonLink>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="inline-flex items-center justify-center rounded-full border border-ink/25 px-6 py-3.5 text-[15px] font-semibold hover:bg-ink/5"
          >
            {site.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
