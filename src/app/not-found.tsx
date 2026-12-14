import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-serif text-[8rem] italic leading-none sm:text-[12rem]">404</p>
      <p className="mt-4 text-xl text-muted">Diese Seite gibt es leider nicht.</p>
      <Link href="/" className="mt-8 rounded-full bg-fg px-6 py-3.5 font-medium text-bg hover:bg-accent">
        Zur Startseite
      </Link>
    </main>
  );
}
