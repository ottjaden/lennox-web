import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt & Offerte",
  description: "Unverbindliche Offerte für deine Website, Web-App oder App anfragen. Antwort innert 24 Stunden.",
};

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ projekt?: string }>;
}) {
  const { projekt } = await searchParams;
  const { contact, contactPage } = site;
  const waText = encodeURIComponent("Hoi Lennox, ich interessiere mich für eine Website für meinen Betrieb.");

  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-44 sm:pb-32">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>{contactPage.eyebrow}</Eyebrow>
          <h1 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tight sm:text-8xl animate-rise">
            {contactPage.title}
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/75">{contactPage.lead}</p>

          <div className="mt-12 space-y-3">
            <ContactRow label="E-Mail" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactRow label="Telefon" value={contact.phone} href={`tel:${contact.phoneHref}`} />
            <ContactRow label="WhatsApp" value="Nachricht schreiben" href={`https://wa.me/${contact.whatsapp}?text=${waText}`} />
            <ContactRow label="Region" value={`${site.region} & ganze Schweiz`} />
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-mute">
            <span className="h-2 w-2 rounded-full bg-lime animate-pulse-glow" /> {contact.responseTime}
          </p>
        </div>
        <ContactForm preset={projekt} />
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <>
      <span className="font-mono text-xs uppercase tracking-[0.15em] text-mute">{label}</span>
      <span className="min-w-0 truncate text-right font-medium">{value}</span>
    </>
  );
  const cls = "flex items-center justify-between gap-4 rounded-2xl border border-line bg-ink-2 px-5 py-4 transition-colors";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${cls} hover:border-lime hover:text-lime`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
