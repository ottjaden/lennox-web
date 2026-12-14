import Link from "next/link";
import { demos, site } from "@/lib/site";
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
            <div className="mt-6 flex gap-3">
              <SocialLink href={site.contact.instagram} label="Instagram">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
                </svg>
              </SocialLink>
              <SocialLink href={site.contact.tiktok} label="TikTok">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.36-2.47V9.68a5.73 5.73 0 0 0-.77-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" />
                </svg>
              </SocialLink>
            </div>
          </div>
          <FooterCol title="Seiten">
            {site.nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Beispiele">
            {demos.map((d) => (
              <FooterLink key={d.slug} href={`/demos/${d.slug}`}>
                {d.style} · {d.type}
              </FooterLink>
            ))}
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

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.name} auf ${label}`}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-fg hover:bg-fg hover:text-bg"
    >
      {children}
    </a>
  );
}
