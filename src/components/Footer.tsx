import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">{site.claim}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Verfügbar für neue Projekte
            </p>
          </div>
          <FooterCol title="Seiten">
            {site.nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Demos">
            <FooterLink href="/demos/restaurant">Restaurant</FooterLink>
            <FooterLink href="/demos/lieferdienst">Lieferdienst</FooterLink>
            <FooterLink href="/demos/bowling">Bowlingcenter</FooterLink>
          </FooterCol>
          <FooterCol title="Kontakt">
            <a href={`mailto:${site.contact.email}`} className="text-sm text-paper/80 hover:text-lime break-all">{site.contact.email}</a>
            <a href={`tel:${site.contact.phoneHref}`} className="text-sm text-paper/80 hover:text-lime">{site.contact.phone}</a>
            <span className="text-sm text-mute">{site.region}, Schweiz</span>
          </FooterCol>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Mit Sorgfalt gebaut im Aargau.</p>
          <div className="flex gap-5">
            <Link href="/impressum" className="hover:text-paper">Impressum</Link>
            <Link href="/impressum#datenschutz" className="hover:text-paper">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">{title}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-paper/80 transition-colors hover:text-lime">
      {children}
    </Link>
  );
}
