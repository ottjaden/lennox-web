/**
 * ─────────────────────────────────────────────────────────────
 *  ZENTRALE INHALTSDATEI – Lennox Studio
 *  Alle Texte, Kontaktdaten und Preise der Agentur-Website.
 *  Einfach hier ändern, alles andere passt sich automatisch an.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Lennox Studio",
  shortName: "Lennox",
  domain: "lennoxstudio.ch",
  url: "https://lennoxstudio.ch",
  claim: "Websites für Betriebe, die gefunden werden wollen.",
  description:
    "Lennox Studio baut moderne, schnelle Websites, Web-Apps und Apps für Restaurants, Bars, Lieferdienste und kleine Betriebe im Aargau und in der ganzen Schweiz. Websites ab CHF 99.–.",
  region: "Kanton Aargau",

  contact: {
    person: "Jaden Ott",
    firstName: "Jaden",
    email: "lennoxstudio5000@gmail.com", // später evtl. hallo@lennoxstudio.ch
    phone: "+41 79 625 37 04",
    phoneHref: "+41796253704",
    whatsapp: "41796253704", // ohne + und ohne Leerzeichen
    street: "", // optional, leer = wird nicht angezeigt
    zip: "5000",
    city: "Aarau",
    canton: "AG",
    // Social Media: hier später nur den richtigen Kontonamen eintragen
    instagram: "https://www.instagram.com/lennoxstudio.ch",
    tiktok: "https://www.tiktok.com/@lennoxstudio.ch",
    responseTime: "Antwort innert 24 Stunden",
  },

  nav: [
    { href: "/demos", label: "Beispiele" },
    { href: "/preise", label: "Preise" },
    { href: "/ueber-mich", label: "Über mich" },
    { href: "/kontakt", label: "Kontakt" },
  ],

  cta: {
    primary: "Offerte anfragen",
    secondary: "Beispiele ansehen",
  },

  // ── Startseite ────────────────────────────────────────────
  home: {
    hero: {
      eyebrow: "Webdesign aus dem Aargau",
      title: "Deine Website.",
      titleSerif: "Modern, schnell,",
      titleHighlight: "ab CHF 99.–",
      lead: "Für Restaurants, Bars, Lieferdienste, Bowlingcenter und alle Betriebe, die online endlich so gut aussehen wollen wie vor Ort. Persönlich, fair und in wenigen Tagen online.",
      facts: [
        { value: "CHF 99.–", label: "einmalig für deine Website" },
        { value: "ca. 7 Tage", label: "bis deine Seite online ist" },
        { value: "1 Ansprechpartner", label: "von der Idee bis zum Go-live" },
      ],
    },
    branches: [
      "Restaurants",
      "Bars",
      "Lieferdienste",
      "Bowlingcenter",
      "Cafés",
      "Take-aways",
      "Coiffeure",
      "Fitnessstudios",
      "Hofläden",
      "Handwerker",
    ],
    problem: {
      eyebrow: "Das Problem",
      title: "Deine Gäste suchen dich auf Google. Was finden sie?",
      lead: "Über 80 % der Leute suchen auf dem Handy nach einem Restaurant, einem Lieferdienst oder einem Freizeitangebot. Wer dort keine gute Website hat, verliert Kunden an die Konkurrenz, oft ohne es zu merken.",
      points: [
        {
          stat: "Keine",
          title: "Website",
          text: "Ohne Website gibt es keine Speisekarte, keine Öffnungszeiten und keinen Grund, gerade dich zu wählen.",
        },
        {
          stat: "2012",
          title: "Design",
          text: "Veraltete Seiten wirken unprofessionell. Gäste schliessen von deiner Website auf deinen Betrieb.",
        },
        {
          stat: "Mini",
          title: "Schrift auf dem Handy",
          text: "Zoomen, scrollen, verzweifeln. Nach drei Sekunden sind die meisten wieder weg.",
        },
      ],
      solution:
        "Ich baue dir eine Website, die auf jedem Handy top aussieht, schnell lädt und bei Google gefunden wird. Ohne Agentur-Preise und ohne Fachchinesisch.",
    },
    demosIntro: {
      eyebrow: "Beispiele",
      title: "So könnte deine Website aussehen.",
      lead: "Vier Stile, benannt nach Städten: von schlicht bis interaktiv. Klick auf ein Beispiel und probier es direkt aus, auch auf dem Handy.",
    },
    process: {
      eyebrow: "Ablauf",
      title: "In 4 Schritten online.",
      steps: [
        {
          title: "Gespräch",
          duration: "15 Min.",
          text: "Wir telefonieren kurz oder treffen uns auf einen Kaffee. Du erzählst mir von deinem Betrieb, ich höre zu.",
        },
        {
          title: "Entwurf",
          duration: "2–3 Tage",
          text: "Ich gestalte einen ersten Entwurf mit deinen Farben, Texten und Angeboten. Du kannst ihn direkt auf dem Handy anschauen.",
        },
        {
          title: "Feedback",
          duration: "1–2 Tage",
          text: "Du sagst, was dir gefällt und was nicht. Ich passe an, bis alles stimmt.",
        },
        {
          title: "Online",
          duration: "Tag 7",
          text: "Deine Website geht live, mit Domain, SSL-Zertifikat und Google-Eintrag. Fertig.",
        },
      ],
    },
    pricingTeaser: {
      eyebrow: "Preise",
      title: "Faire Preise. Keine Überraschungen.",
      lead: "Eine professionelle Website muss kein Vermögen kosten. Du zahlst einmal und danach nur noch das Hosting.",
    },
    aboutTeaser: {
      eyebrow: "Über mich",
      title: "Kein Callcenter. Einfach ich.",
      text: "Ich bin Jaden, Webentwickler aus dem Aargau. Bei mir hast du einen persönlichen Ansprechpartner, der deine Nachricht selbst liest und schnell umsetzt.",
      link: "Mehr über mich",
    },
    finalCta: {
      title: "Bereit für deine neue Website?",
      lead: "Schreib mir ein paar Zeilen zu deinem Betrieb. Du bekommst innert 24 Stunden eine unverbindliche Offerte.",
    },
  },

  // ── Preise ────────────────────────────────────────────────
  pricing: {
    eyebrow: "Preise",
    title: "Klar. Fair. Transparent.",
    lead: "Du weisst von Anfang an, was du bezahlst. Alle Preise in CHF, keine versteckten Kosten.",
    plans: [
      {
        id: "website",
        name: "Website",
        tagline: "Für alle, die online gut dastehen wollen.",
        price: "99.–",
        priceNote: "einmalig",
        recurring: "danach CHF 20.– pro Jahr Hosting",
        highlight: true,
        badge: "Beliebteste Wahl",
        features: [
          "Modernes, individuelles Design",
          "Perfekt auf Handy, Tablet und Computer",
          "Bis zu 5 Bereiche (z.B. Angebot, Speisekarte, Öffnungszeiten)",
          "Kontaktformular und Google-Maps-Anfahrt",
          "Grundlegende Google-Optimierung (SEO)",
          "SSL-Zertifikat (https) inklusive",
          "Hosting auf schnellen Schweizer bzw. europäischen Servern",
          "2 Korrekturrunden",
        ],
        cta: "Website anfragen",
      },
      {
        id: "webapp",
        name: "Web-App",
        tagline: "Für Betriebe, die online Geschäfte machen.",
        price: "Auf Anfrage",
        priceNote: "",
        recurring: "Preis je nach Umfang",
        highlight: false,
        badge: "",
        features: [
          "Alles aus dem Website-Paket",
          "Online-Reservationen mit Bestätigung",
          "Online-Bestellungen mit Warenkorb",
          "Zahlungen mit Karte und TWINT",
          "Admin-Bereich: Menü, Preise, Zeiten selbst ändern",
          "E-Mail-Benachrichtigungen bei neuen Bestellungen",
        ],
        cta: "Web-App besprechen",
      },
      {
        id: "app",
        name: "App",
        tagline: "Für Stammkunden direkt auf dem Homescreen.",
        price: "Auf Anfrage",
        priceNote: "",
        recurring: "Preis je nach Umfang",
        highlight: false,
        badge: "",
        features: [
          "Eigene App für iPhone und Android",
          "Push-Nachrichten für Aktionen und News",
          "Digitale Treuepunkte und Stempelkarte",
          "Bestellen und Reservieren direkt in der App",
          "Veröffentlichung im App Store und Google Play",
        ],
        cta: "App besprechen",
      },
    ],
    extras: {
      title: "Optional dazu",
      items: [
        { name: "Eigene Domain (.ch)", price: "ca. CHF 15.– / Jahr" },
        { name: "Zusätzliche Unterseite", price: "CHF 30.–" },
        { name: "Änderungen nach Go-live", price: "ab CHF 25.–" },
        { name: "Texte schreiben lassen", price: "CHF 49.–" },
      ],
    },
  },

  faq: [
    {
      q: "Was ist im Preis von CHF 99.– inklusive?",
      a: "Design, Umsetzung, Handy-Optimierung, Kontaktformular, Google-Maps-Anfahrt, SSL-Zertifikat und zwei Korrekturrunden. Danach zahlst du nur CHF 20.– pro Jahr für das Hosting. Eine eigene .ch-Domain kostet bei Bedarf zusätzlich ca. CHF 15.– pro Jahr.",
    },
    {
      q: "Wie lange dauert es, bis meine Website online ist?",
      a: "Meistens rund eine Woche. Das hängt vor allem davon ab, wie schnell ich Texte, Logo und Infos von dir bekomme. Wenn es eilt, geht es oft auch schneller.",
    },
    {
      q: "Kann ich später Änderungen machen?",
      a: "Klar. Kleine Anpassungen wie neue Öffnungszeiten oder Preise erledige ich für dich, meist am gleichen Tag. Grössere Änderungen offeriere ich dir vorher transparent. Mit einer Web-App kannst du vieles auch selbst im Admin-Bereich anpassen.",
    },
    {
      q: "Was passiert mit meiner bestehenden Domain?",
      a: "Die behältst du. Ich verbinde deine bestehende Domain (z.B. dein-betrieb.ch) mit der neuen Website, und deine E-Mail-Adressen funktionieren weiter wie bisher. Hast du noch keine Domain, helfe ich dir bei der Registrierung.",
    },
    {
      q: "Muss ich Texte und Fotos selbst liefern?",
      a: "Am besten ja, denn niemand kennt deinen Betrieb so gut wie du. Wenn du keine Lust zum Schreiben hast, formuliere ich die Texte für dich. Fotos kannst du mit dem Handy machen, ich zeige dir, worauf es ankommt.",
    },
    {
      q: "Arbeitest du nur im Aargau?",
      a: "Ich starte im Kanton Aargau, weil ich hier persönlich vorbeikommen kann. Per Telefon und Videocall arbeite ich aber gerne mit Betrieben in der ganzen Schweiz.",
    },
  ],

  // ── Über mich ─────────────────────────────────────────────
  about: {
    eyebrow: "Über mich",
    title: "Hoi, ich bin Jaden.",
    lead: "Webentwickler aus Aarau, mit einer Schwäche für gutes Design und schnelle Websites.",
    paragraphs: [
      "Ich entwickle Websites, Web-Apps und Apps mit denselben modernen Technologien, die auch grosse Firmen einsetzen. Schnell, sicher und auf dem Handy genauso gut wie auf dem Computer.",
      "Mir ist aufgefallen: Viele tolle Betriebe in meiner Region haben keine oder eine veraltete Website. Grosse Agenturen sind für sie zu teuer und Baukästen zu kompliziert. Genau da setze ich an.",
      "Bei mir gibt es keine Projektmanager, keine Warteschlangen und keine Rechnungen für jedes Telefonat. Du schreibst mir, ich antworte und setze es um.",
    ],
    values: [
      {
        title: "Persönlich",
        text: "Ein Ansprechpartner von A bis Z. Du hast meine Handynummer, nicht die einer Hotline.",
      },
      {
        title: "Schnell",
        text: "Erster Entwurf in wenigen Tagen. Änderungen meist am gleichen Tag.",
      },
      {
        title: "Fair",
        text: "Websites ab CHF 99.–. Transparente Preise, keine Knebelverträge.",
      },
      {
        title: "Lokal",
        text: "Aus dem Aargau, für die Schweiz. Ich komme gerne auch persönlich vorbei.",
      },
    ],
    facts: [
      { value: "7", label: "Tage bis online" },
      { value: "24h", label: "Antwortzeit" },
      { value: "100%", label: "Handy-optimiert" },
    ],
  },

  // ── Kontakt ───────────────────────────────────────────────
  contactPage: {
    eyebrow: "Kontakt",
    title: "Lass uns reden.",
    lead: "Erzähl mir kurz von deinem Betrieb und was du dir vorstellst. Du bekommst innert 24 Stunden eine unverbindliche Offerte, kostenlos natürlich.",
    projectTypes: ["Website (ab CHF 99.–)", "Web-App", "App", "Weiss ich noch nicht"],
    success: "Danke! Deine Anfrage ist angekommen. Ich melde mich innert 24 Stunden bei dir.",
    mailtoNote: "Dein Mailprogramm öffnet sich mit der vorausgefüllten Nachricht. Bitte nur noch auf «Senden» klicken.",
    privacyNote: "Mit dem Absenden erklärst du dich einverstanden, dass ich deine Angaben zur Bearbeitung der Anfrage verwende.",
  },

  // ── Impressum & Datenschutz ───────────────────────────────
  legal: {
    owner: "Jaden Ott",
    company: "Lennox Studio (Einzelunternehmen)",
    uid: "", // z.B. "CHE-123.456.789", sobald im Handelsregister eingetragen
    hostingProvider: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA",
    lastUpdated: "Dezember 2026",
  },

  demoBar: {
    text: "Demo-Website von Lennox Studio",
    sub: "So könnte deine Website aussehen",
    cta: "Anfragen",
  },
} as const;

/**
 * Die 4 Stile (benannt nach Städten) mit je einer Demo-Website.
 * Reihenfolge = Reihenfolge auf der Website.
 */
export const demos = [
  {
    slug: "restaurant",
    style: "Oslo",
    styleTagline: "Schlicht & klar",
    styleText: "Ruhig, aufgeräumt, nur das Wesentliche. Ideal für den Start.",
    name: "Trattoria Sole",
    type: "Restaurant",
    url: "trattoria-sole.ch",
    description:
      "Ein schlichter, klarer Auftritt für ein italienisches Restaurant: Speisekarte, Öffnungszeiten, Tischreservation und Anfahrt auf einen Blick.",
    features: ["Speisekarte", "Tischreservation", "Öffnungszeiten", "Anfahrt"],
    theme: "sole",
  },
  {
    slug: "lieferdienst",
    style: "Mailand",
    styleTagline: "Modern & eigenständig",
    styleText: "Kräftige Farben, klare Formen und viel Charakter.",
    name: "Rapido Pizza Kurier",
    type: "Lieferdienst",
    url: "rapido-kurier.ch",
    description:
      "Ein mutiges, eigenständiges Design für einen Pizza-Kurier. Mit funktionierendem Warenkorb, PLZ-Prüfung und Bestellung per WhatsApp.",
    features: ["Warenkorb", "PLZ-Check", "Mindestbestellwert", "WhatsApp-Bestellung"],
    theme: "rapido",
  },
  {
    slug: "reisebuero",
    style: "Lissabon",
    styleTagline: "Filmisch & bildstark",
    styleText: "Video-Intro, Fotos im Vollbild, grosse leichte Schrift. Für Betriebe mit starken Bildern.",
    name: "Weitblick Reisen",
    type: "Reisebüro",
    url: "weitblick-reisen.ch",
    description:
      "Ein filmischer Auftritt für ein Reisebüro: Start mit Vollbild-Video, Reiseziele als Vollbild-Fotos, die beim Scrollen übereinander gleiten, und direkte Anfrage.",
    features: ["Video-Intro", "Vollbild-Fotos", "Scroll-Effekte", "Anfrageformular"],
    theme: "weitblick",
  },
  {
    slug: "bowling",
    style: "Tokio",
    styleTagline: "Interaktiv & verspielt",
    styleText: "Animationen, Effekte und sogar ein Mini-Game. Ein Erlebnis.",
    name: "Strike Arena",
    type: "Bowlingcenter",
    url: "strike-arena.ch",
    description:
      "Eine interaktive Website für ein Bowlingcenter: Mini-Bowling-Game im Browser, Bahnreservation, Preise, Events und Bar.",
    features: ["Bowling-Game", "Bahnreservation", "Animationen", "Events"],
    theme: "strike",
  },
] as const;

export type Demo = (typeof demos)[number];

export const formatCHF = (value: number) =>
  `CHF ${value.toFixed(2).replace(/\.00$/, ".–")}`;
