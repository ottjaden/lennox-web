/** Inhalte der Demo «Weitblick Reisen» (fiktiver Betrieb, Stil Lissabon) */
import type { StaticImageData } from "next/image";
import rigi from "@/assets/reisen/rigi.jpg";
import oeschinensee from "@/assets/reisen/oeschinensee.jpg";
import neuschwanstein from "@/assets/reisen/neuschwanstein.jpg";
import eibsee from "@/assets/reisen/eibsee.jpg";
import kauai from "@/assets/reisen/kauai.jpg";
import strand from "@/assets/reisen/strand.jpg";
import introPoster from "@/assets/reisen/intro-poster.jpg";

export type Trip = {
  id: string;
  title: string;
  place: string;
  days: number;
  price: string;
  categories: string[];
  image: StaticImageData;
  teaser: string;
  highlights: string[];
};

export const weitblick = {
  name: "Weitblick Reisen",
  address: "Bahnhofstrasse 20, 5000 Aarau",
  phone: "062 000 00 03",
  email: "hallo@weitblick-reisen.ch",
  hours: "Mo – Fr 9:00 – 18:00 · Sa 9:00 – 13:00",
  hero: strand,
  heroCaption: "Kauai, Hawaii",
  intro: {
    poster: introPoster,
    video: "/videos/weitblick-intro.mp4",
    videoSmall: "/videos/weitblick-intro-sm.mp4",
  },
  trips: [
    {
      id: "rigi",
      title: "Winterzauber auf der Rigi",
      place: "Rigi, Schweiz",
      days: 2,
      price: "ab CHF 390.–",
      categories: ["Schweiz", "Berge"],
      image: rigi,
      teaser: "Sonnenaufgang über dem Nebelmeer, verschneite Tannen und eine Nacht im Berghotel auf der Königin der Berge.",
      highlights: ["Fahrt mit der Zahnradbahn", "1 Nacht im Berghotel mit Halbpension", "Geführte Schneeschuhwanderung", "Sonnenaufgang auf Rigi Kulm"],
    },
    {
      id: "oeschinensee",
      title: "Wanderweekend am Oeschinensee",
      place: "Kandersteg, Schweiz",
      days: 3,
      price: "ab CHF 590.–",
      categories: ["Schweiz", "Berge", "Seen"],
      image: oeschinensee,
      teaser: "Türkisblaues Wasser, mächtige Felswände und Alpwiesen voller Blumen: einer der schönsten Bergseen der Alpen.",
      highlights: ["2 Nächte im Hotel in Kandersteg", "Gondelbahn-Ticket inklusive", "Panorama-Wanderung mit Picknick", "Ruderboot auf dem See"],
    },
    {
      id: "neuschwanstein",
      title: "Königsschlösser in Bayern",
      place: "Füssen, Deutschland",
      days: 3,
      price: "ab CHF 640.–",
      categories: ["Kultur"],
      image: neuschwanstein,
      teaser: "Märchenhaftes Schloss Neuschwanstein, glitzernde Seen und gemütliche Altstadtgassen im Allgäu.",
      highlights: ["Bequeme Anreise im Reisecar ab Aarau", "Führung durch Neuschwanstein", "2 Nächte in Füssen mit Frühstück", "Ausflug zum Forggensee"],
    },
    {
      id: "eibsee",
      title: "Eibsee & Zugspitze",
      place: "Garmisch, Deutschland",
      days: 4,
      price: "ab CHF 820.–",
      categories: ["Berge", "Seen"],
      image: eibsee,
      teaser: "Karibisch klares Wasser vor der Kulisse der Zugspitze. Baden, wandern und hoch hinaus auf Deutschlands höchsten Gipfel.",
      highlights: ["3 Nächte direkt am See", "Seilbahn auf die Zugspitze", "Rundwanderung um den Eibsee", "Stand-up-Paddle-Miete"],
    },
    {
      id: "kauai",
      title: "Kauai, die Garteninsel",
      place: "Hawaii, USA",
      days: 14,
      price: "ab CHF 4'890.–",
      categories: ["Strand"],
      image: kauai,
      teaser: "Goldene Strände, smaragdgrüne Klippen und der Pazifik vor der Tür. Hawaii, wie es ursprünglicher nicht sein könnte.",
      highlights: ["Flüge ab Zürich inklusive", "12 Nächte in ausgewählten Unterkünften", "Mietwagen für die ganze Reise", "Bootsfahrt entlang der Na-Pali-Küste"],
    },
  ] satisfies Trip[],
  featuredId: "kauai",
} as const;
