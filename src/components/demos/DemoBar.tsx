import Link from "next/link";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/Logo";

export function DemoBar() {
  return (
    <div className="demo-bar sticky top-0 z-[60] h-11 border-b border-black/10 bg-[#161514] font-sans text-[#f3f0e9]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-3 sm:px-5">
        <Link href="/demos" className="flex min-w-0 items-center gap-2 text-[12px] sm:text-[13px]">
          <LogoMark className="h-5 w-5 shrink-0" />
          <span className="truncate">
            <span className="font-medium">{site.demoBar.text}</span>
            <span className="hidden opacity-60 sm:inline"> – {site.demoBar.sub}</span>
          </span>
        </Link>
        <Link
          href="/kontakt"
          className="shrink-0 rounded-full bg-[#d93a26] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#161514] sm:text-[13px]"
        >
          {site.demoBar.cta} →
        </Link>
      </div>
    </div>
  );
}
