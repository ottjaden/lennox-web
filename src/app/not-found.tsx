import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-[8rem] font-extrabold leading-none text-lime sm:text-[12rem]">404</p>
      <p className="mt-4 text-xl text-paper/80">Diese Seite gibt es leider nicht.</p>
      <Link href="/" className="mt-8 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink hover:bg-white">
        Zur Startseite
      </Link>
    </main>
  );
}
