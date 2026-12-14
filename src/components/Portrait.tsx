import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { site } from "@/lib/site";

/** Porträtfoto für «Über mich» und die Startseite */
export function Portrait({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <figure className={className}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
        <Image
          src={portrait}
          alt={`${site.contact.person}, ${site.name}`}
          placeholder="blur"
          priority={priority}
          sizes="(min-width: 1024px) 384px, 90vw"
          className="h-full w-full object-cover object-[50%_20%]"
        />
      </div>
      <figcaption className="mt-3 flex justify-between text-sm text-muted">
        <span>{site.contact.person}, Webentwickler</span>
        <span>{site.region}</span>
      </figcaption>
    </figure>
  );
}
