import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Label } from "@/components/ui";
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
  const waText = encodeURIComponent(`Hoi ${contact.firstName}, ich interessiere mich für eine Website für meinen Betrieb.`);

  return (
    <section className="pt-32 pb-24 sm:pt-44 sm:pb-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Label>{contactPage.eyebrow}</Label>
          <h1 className="font-display text-6xl leading-[0.95] font-semibold tracking-[-0.045em] sm:text-8xl animate-rise">
            Lass uns <em className="font-serif font-normal italic tracking-normal">reden.</em>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{contactPage.lead}</p>

          <div className="mt-12 border-t border-fg">
            <ContactRow label="E-Mail" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactRow label="Telefon" value={contact.phone} href={`tel:${contact.phoneHref}`} />
            <ContactRow label="WhatsApp" value="Nachricht schreiben" href={`https://wa.me/${contact.whatsapp}?text=${waText}`} />
            <ContactRow label="Region" value={`${site.region} & ganze Schweiz`} />
          </div>
          <p className="mt-6 text-sm text-muted">{contact.responseTime}</p>
        </div>
        <ContactForm preset={projekt} />
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <>
      <span className="text-muted">{label}</span>
      <span className="min-w-0 truncate text-right font-medium">{value}</span>
    </>
  );
  const cls = "flex items-center justify-between gap-4 border-b border-line py-4 transition-colors";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${cls} hover:text-accent`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
