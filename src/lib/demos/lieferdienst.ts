/** Inhalte der Demo «Rapido Pizza Kurier» (fiktiver Betrieb) */
export const rapido = {
  name: "Rapido Pizza Kurier",
  whatsapp: "41790000000", // Demo-Nummer, ohne + und Leerzeichen
  phone: "062 000 00 01",
  minOrder: 30,
  deliveryFee: 0,
  zipRange: { from: 5000, to: 5099 },
  deliveryTime: "30–45 Min.",
  hours: "Täglich 11:00 – 14:00 & 17:00 – 23:00",
  categories: [
    {
      id: "pizza",
      label: "Pizza",
      emoji: "🍕",
      items: [
        { id: "margherita", name: "Margherita", desc: "Tomaten, Mozzarella, Basilikum", price: 17, tag: "Klassiker", veg: true },
        { id: "diavola", name: "Diavola", desc: "Scharfe Salami, Chili, Mozzarella", price: 21, tag: "Scharf 🌶", veg: false },
        { id: "prosciutto", name: "Prosciutto e Funghi", desc: "Schinken, Champignons, Mozzarella", price: 21, tag: "", veg: false },
        { id: "quattro", name: "Quattro Formaggi", desc: "Mozzarella, Gorgonzola, Fontina, Parmesan", price: 22, tag: "", veg: true },
        { id: "tonno", name: "Tonno e Cipolla", desc: "Thunfisch, rote Zwiebeln, Oliven", price: 21.5, tag: "", veg: false },
        { id: "rapido", name: "Rapido Spezial", desc: "Salami, Peperoni, Speck, Ei, Oregano", price: 24, tag: "Bestseller", veg: false },
        { id: "verdure", name: "Verdure", desc: "Grilliertes Gemüse, Mozzarella, Pesto", price: 20, tag: "", veg: true },
      ],
    },
    {
      id: "salat",
      label: "Salate",
      emoji: "🥗",
      items: [
        { id: "misto", name: "Insalata mista", desc: "Gemischter Salat, Hausdressing", price: 9, tag: "", veg: true },
        { id: "caprese", name: "Caprese", desc: "Tomaten, Mozzarella, Basilikum", price: 13.5, tag: "", veg: true },
      ],
    },
    {
      id: "dessert",
      label: "Dessert",
      emoji: "🍰",
      items: [
        { id: "tiramisu", name: "Tiramisù", desc: "Hausgemacht, im Becher", price: 8, tag: "", veg: true },
        { id: "nutella", name: "Pizza Nutella", desc: "Mini-Pizza mit Nutella & Puderzucker", price: 11, tag: "Neu", veg: true },
      ],
    },
    {
      id: "drinks",
      label: "Getränke",
      emoji: "🥤",
      items: [
        { id: "cola", name: "Coca-Cola 0.5 l", desc: "Original oder Zero", price: 4.5, tag: "", veg: true },
        { id: "rivella", name: "Rivella Rot 0.5 l", desc: "Das Schweizer Original", price: 4.5, tag: "", veg: true },
        { id: "bier", name: "Feldschlösschen 0.5 l", desc: "Ab 16 Jahren", price: 5, tag: "", veg: true },
        { id: "wasser", name: "Mineralwasser 0.5 l", desc: "Mit oder ohne", price: 3.5, tag: "", veg: true },
      ],
    },
  ],
} as const;

export type RapidoItem = (typeof rapido.categories)[number]["items"][number];
