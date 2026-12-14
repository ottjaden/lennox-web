import type { Metadata } from "next";
import "@fontsource-variable/fredoka";
import { RapidoApp } from "@/components/demos/RapidoApp";

export const metadata: Metadata = {
  title: "Rapido Pizza Kurier – Demo",
  description: "Demo-Website eines Pizza-Lieferdienstes mit Warenkorb und WhatsApp-Bestellung, gestaltet von Lennox Studio.",
  robots: { index: false },
};

export default function LieferdienstPage() {
  return <RapidoApp />;
}
