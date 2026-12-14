# Lennox Studio – Website

Website der Webdesign-Agentur Lennox Studio, gebaut mit Next.js (App Router), TypeScript und Tailwind CSS.

## Lokal starten

```bash
npm install
npm run dev
```

Danach im Browser http://localhost:3000 öffnen. Mit `npm run build` prüfst du, ob alles fehlerfrei baut.

## Auf Vercel online stellen

1. Repository auf GitHub pushen (ist bereits auf GitHub).
2. Auf vercel.com mit GitHub anmelden → **Add New… → Project** → Repository `lennox-web` importieren.
3. Framework wird automatisch als Next.js erkannt → **Deploy**.
4. Eigene Domain: im Vercel-Projekt unter **Settings → Domains** `lennoxstudio.ch` hinzufügen und die angezeigten DNS-Einträge bei deinem Domain-Anbieter eintragen.

Jeder Push auf den Hauptbranch wird danach automatisch neu veröffentlicht.

## Inhalte ändern

| Was | Datei |
| --- | --- |
| Alle Texte, Kontaktdaten, Preise, FAQ, Impressum-Angaben | `src/lib/site.ts` |
| Inhalte der Demo «Trattoria Sole» | `src/lib/demos/restaurant.ts` |
| Inhalte der Demo «Rapido Pizza Kurier» | `src/lib/demos/lieferdienst.ts` |
| Inhalte der Demo «Strike Arena» | `src/lib/demos/bowling.ts` |
| Farben & Schriften | `src/app/globals.css` (Block `@theme`) |

## Kontaktformular anschliessen

Ohne weitere Einrichtung öffnet das Formular das Mailprogramm des Besuchers mit vorausgefülltem Text (mailto).

**Mit Formspree (empfohlen, gratis bis 50 Nachrichten/Monat):**

1. Auf formspree.io ein Konto erstellen und ein neues Formular anlegen.
2. Die Formular-ID kopieren (der Teil nach `/f/`, z.B. `xyzabcd`).
3. In Vercel unter **Settings → Environment Variables** `NEXT_PUBLIC_FORMSPREE_ID` = `xyzabcd` eintragen und neu deployen.
   Lokal: Datei `.env.local` mit `NEXT_PUBLIC_FORMSPREE_ID=xyzabcd` anlegen.

Danach landen alle Anfragen direkt in deinem E-Mail-Postfach.

## Platzhalter, die du ersetzen musst

In `src/lib/site.ts`:

- `contact.person`, `contact.street`, `contact.zip`, `contact.city`: dein Name und deine Adresse
- `contact.email`, `contact.phone`, `contact.phoneHref`, `contact.whatsapp`: deine echte E-Mail-Adresse und Handynummer
- `contact.instagram`
- `legal.owner`, `legal.uid`: Impressum (UID nur, falls du im Handelsregister eingetragen bist)
- `about.lead` und `about.paragraphs`: dein persönlicher Text (alle mit `[PLATZHALTER]` markiert)

Weitere:

- Foto: `src/components/PhotoPlaceholder.tsx` → später durch ein echtes Bild ersetzen (Bild nach `public/` legen und `next/image` verwenden).
- Die Demo-WhatsApp-Nummer in `src/lib/demos/lieferdienst.ts` ist fiktiv.
- Die Datenschutzerklärung unter `/impressum` ist eine Vorlage. Bitte prüfe sie vor dem Go-live.
