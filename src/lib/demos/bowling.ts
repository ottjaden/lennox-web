/** Inhalte der Demo «Strike Arena» (fiktiver Betrieb) */
export const strike = {
  name: "Strike Arena",
  address: "Industriestrasse 42, 5400 Baden",
  phone: "056 000 00 02",
  email: "play@strike-arena.ch",
  lanes: 12,
  maxPerLane: 6,
  hours: [
    { day: "Mo – Do", time: "14:00 – 23:00" },
    { day: "Fr", time: "14:00 – 01:00" },
    { day: "Sa", time: "11:00 – 01:00" },
    { day: "So", time: "11:00 – 22:00" },
  ],
  // Preis pro Bahn und Stunde
  prices: [
    { label: "Mo – Fr bis 17 Uhr", price: 39, note: "Happy Hour" },
    { label: "Mo – Do ab 17 Uhr", price: 49, note: "" },
    { label: "Fr – So & Feiertage", price: 59, note: "" },
  ],
  extras: [
    { label: "Bowlingschuhe", price: 4, unit: "pro Person" },
    { label: "Kinderbahn mit Banden", price: 0, unit: "gratis auf Wunsch" },
    { label: "Schwarzlicht-Bowling", price: 10, unit: "Aufpreis pro Bahn" },
  ],
  slots: ["14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
  packages: [
    {
      id: "kids",
      title: "Kindergeburtstag",
      price: "ab CHF 25.– pro Kind",
      color: "#22e6ff",
      items: [
        "2 Stunden Bowling mit Banden",
        "Bowlingschuhe inklusive",
        "Pommes, Chicken Nuggets & Sirup",
        "Geburtstagskuchen mit Kerzen",
        "Gratis für das Geburtstagskind",
      ],
    },
    {
      id: "firma",
      title: "Firmenevents",
      price: "ab CHF 55.– pro Person",
      color: "#ff2bd6",
      items: [
        "Exklusive Bahnen oder ganze Halle",
        "Apéro riche oder Burger-Buffet",
        "Teamturnier mit Siegerpokal",
        "Lounge mit Beamer für Präsentationen",
        "Bis 120 Personen",
      ],
    },
  ],
  bar: [
    {
      category: "Drinks",
      items: [
        { name: "Strike Spritz", price: 12 },
        { name: "Neon Mule", price: 14 },
        { name: "Bier vom Fass 0.5 l", price: 7.5 },
        { name: "Softdrinks", price: 4.5 },
      ],
    },
    {
      category: "Snacks",
      items: [
        { name: "Nachos mit Cheese-Dip", price: 11 },
        { name: "Smash Burger & Fries", price: 22 },
        { name: "Chicken Wings (8 Stk.)", price: 15 },
        { name: "Pommes Frites", price: 7 },
      ],
    },
  ],
} as const;
