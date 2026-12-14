/** Inhalte der Demo «Trattoria Sole» (fiktiver Betrieb) */
export const sole = {
  name: "Trattoria Sole",
  tagline: "Cucina italiana con amore",
  intro:
    "Seit 1998 kochen wir in der Altstadt von Aarau, wie es unsere Nonna in Kalabrien getan hat: mit frischer Pasta, langsam gekochten Saucen und viel Zeit für unsere Gäste.",
  address: { street: "Rathausgasse 12", city: "5000 Aarau" },
  phone: "062 000 00 00",
  email: "ciao@trattoria-sole.ch",
  hours: [
    { day: "Montag", time: "Ruhetag" },
    { day: "Dienstag – Freitag", time: "11:30 – 14:00 · 17:30 – 23:00" },
    { day: "Samstag", time: "17:00 – 23:30" },
    { day: "Sonntag", time: "11:30 – 21:00" },
  ],
  menu: [
    {
      category: "Antipasti",
      items: [
        { name: "Bruschetta al pomodoro", desc: "Geröstetes Brot, Tomaten, Basilikum, Knoblauch", price: 12.5 },
        { name: "Vitello tonnato", desc: "Kalbfleisch, Thunfischsauce, Kapern", price: 22 },
        { name: "Burrata pugliese", desc: "Cremige Burrata, Kirschtomaten, Rucola", price: 19.5 },
        { name: "Carpaccio di manzo", desc: "Rindscarpaccio, Parmigiano, Zitrone", price: 21 },
      ],
    },
    {
      category: "Pasta",
      items: [
        { name: "Tagliatelle al ragù", desc: "Hausgemachte Tagliatelle, 6 Stunden geschmortes Ragù", price: 26 },
        { name: "Spaghetti alle vongole", desc: "Venusmuscheln, Weisswein, Petersilie", price: 29 },
        { name: "Ravioli ricotta e spinaci", desc: "Salbeibutter, Parmigiano", price: 25.5 },
        { name: "Cacio e pepe", desc: "Tonnarelli, Pecorino romano, schwarzer Pfeffer", price: 23 },
      ],
    },
    {
      category: "Secondi",
      items: [
        { name: "Saltimbocca alla romana", desc: "Kalbsschnitzel, Rohschinken, Salbei, Rosmarinkartoffeln", price: 38 },
        { name: "Branzino al forno", desc: "Wolfsbarsch aus dem Ofen, Ofengemüse", price: 42 },
        { name: "Ossobuco", desc: "Geschmorte Kalbshaxe, Safranrisotto", price: 44 },
      ],
    },
    {
      category: "Dolci",
      items: [
        { name: "Tiramisù della casa", desc: "Nach Nonnas Rezept", price: 11 },
        { name: "Panna cotta", desc: "Mit Waldbeeren", price: 10 },
        { name: "Affogato", desc: "Vanilleglace, Espresso", price: 8.5 },
      ],
    },
  ],
  gallery: [
    { label: "Unsere Pasta", from: "#e3b45c", to: "#9c4a22" },
    { label: "Der Speisesaal", from: "#7d4b2e", to: "#2b1d14" },
    { label: "Die Terrasse", from: "#8fa05a", to: "#3e4a24" },
    { label: "Antipasti", from: "#d8723f", to: "#6b2a17" },
    { label: "Weinkeller", from: "#7a2633", to: "#2a0d12" },
    { label: "Dolci", from: "#f0d9b0", to: "#a7774a" },
  ],
} as const;
