"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-bg/90 backdrop-blur-md" : "border-b border-transparent"}`}>
        <div className="container-x flex h-16 items-center justify-between sm:h-20">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[15px] transition-colors ${active ? "text-fg underline decoration-accent decoration-2 underline-offset-[6px]" : "text-fg/70 hover:text-fg"}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/kontakt" className="rounded-full bg-fg px-5 py-2.5 text-[15px] font-medium text-bg transition-colors hover:bg-accent">
              {site.cta.primary}
            </Link>
          </nav>
          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-[1.5px] w-6 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-[1.5px] w-6 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>

      <div className={`fixed inset-x-0 top-16 bottom-0 bg-bg transition-opacity duration-300 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav className="container-x flex h-full flex-col pt-6 pb-10" aria-label="Mobile Navigation">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="border-b border-line py-5 font-display text-4xl font-semibold tracking-[-0.03em]">
              {item.label}
            </Link>
          ))}
          <div className="mt-auto space-y-4">
            <Link href="/kontakt" className="flex w-full items-center justify-center rounded-full bg-fg py-4 text-base font-medium text-bg">
              {site.cta.primary}
            </Link>
            <a href={`tel:${site.contact.phoneHref}`} className="block text-center text-sm text-muted">
              oder ruf an: {site.contact.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
