import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs leading-relaxed text-muted">{site.claim}</p>
          </div>
          <FooterCol title="Seiten">
            {site.nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Beispiele">
            <FooterLink href="/demos/restaurant">Restaurant</FooterLink>
            <FooterLink href="/demos/lieferdienst">Lieferdienst</FooterLink>
            <FooterLink href="/demos/bowling">Bowlingcenter</FooterLink>
          </FooterCol>
          <FooterCol title="Kontakt">
            <a href={`mailto:${site.contact.email}`} className="break-all hover:text-accent">{site.contact.email}</a>
            <a href={`tel:${site.contact.phoneHref}`} className="hover:text-accent">{site.contact.phone}</a>
            <span className="text-muted">{site.region}, Schweiz</span>
          </FooterCol>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-fg">Impressum</Link>
            <Link href="/impressum#datenschutz" className="hover:text-fg">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-sm text-muted">{title}</p>
      <div className="flex flex-col gap-2.5 text-[15px]">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="transition-colors hover:text-accent">
      {children}
    </Link>
  );
}
