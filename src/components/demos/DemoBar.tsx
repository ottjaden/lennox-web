import Link from "next/link";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/Logo";

export function DemoBar() {
  return (
    <div className="sticky top-0 z-[60] border-b border-white/10 bg-ink font-sans text-paper">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-3 px-3 sm:px-5">
        <Link href="/demos" className="flex min-w-0 items-center gap-2 text-[12px] sm:text-[13px]">
          <LogoMark className="h-5 w-5 shrink-0" />
          <span className="truncate">
            <span className="font-semibold">{site.demoBar.text}</span>
            <span className="hidden text-mute sm:inline"> – {site.demoBar.sub}</span>
          </span>
        </Link>
        <Link
          href="/kontakt"
          className="shrink-0 rounded-full bg-lime px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-white sm:text-[13px]"
        >
          {site.demoBar.cta} →
        </Link>
      </div>
    </div>
  );
}
