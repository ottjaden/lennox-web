import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Impressum & Datenschutz",
  robots: { index: false },
};

export default function ImpressumPage() {
  const { contact, legal } = site;
  return (
    <>
      <PageHero label="Rechtliches" title="Impressum & Datenschutz" />
      <div className="container-x pb-28">
        <div className="max-w-3xl space-y-16 text-fg/80 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-[-0.03em] [&_h2]:text-fg [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-fg [&_p]:leading-relaxed">
          <section>
            <h2>Impressum</h2>
            <h3>Verantwortlich für den Inhalt</h3>
            <p>
              {legal.company}
              <br />
              {legal.owner}
              <br />
              {contact.street && (
                <>
                  {contact.street}
                  <br />
                </>
              )}
              {contact.zip} {contact.city}, Schweiz
            </p>
            <h3>Kontakt</h3>
            <p>
              E-Mail: <a className="underline underline-offset-4 hover:text-accent" href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              Telefon: {contact.phone}
            </p>
            {legal.uid && (
              <>
                <h3>Unternehmens-Identifikationsnummer (UID)</h3>
                <p>{legal.uid}</p>
              </>
            )}
            <h3>Haftungsausschluss</h3>
            <p>
              Der Autor übernimmt keine Gewähr für die Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und
              Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder
              immaterieller Art, die aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen
              entstanden sind, werden ausgeschlossen.
            </p>
            <h3>Haftung für Links</h3>
            <p>
              Verweise und Links auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche
              Verantwortung für solche Websites abgelehnt.
            </p>
            <h3>Demo-Websites</h3>
            <p>
              Die unter «Beispiele» gezeigten Betriebe (Trattoria Sole, Rapido Pizza Kurier, Weitblick Reisen, Strike Arena) sind frei
              erfunden und dienen ausschliesslich der Veranschaulichung. Reservationen und Bestellungen werden dort nicht
              verarbeitet. Die Fotos der Demo «Weitblick Reisen» sind eigene Aufnahmen.
            </p>
          </section>

          <section id="datenschutz" className="scroll-mt-28">
            <h2>Datenschutzerklärung</h2>
            <p className="mt-4">
              Diese Datenschutzerklärung informiert dich darüber, wie {site.name} Personendaten bearbeitet. Grundlage ist
              das Schweizer Bundesgesetz über den Datenschutz (DSG).
            </p>
            <h3>Verantwortliche Stelle</h3>
            <p>
              {legal.owner}, {contact.street && `${contact.street}, `}{contact.zip} {contact.city}, {contact.email}
            </p>
            <h3>Kontaktformular und E-Mail</h3>
            <p>
              Wenn du mir über das Kontaktformular oder per E-Mail schreibst, bearbeite ich deine Angaben (Name, Betrieb,
              E-Mail, Telefon, Nachricht) ausschliesslich, um deine Anfrage zu beantworten und eine Offerte zu erstellen.
              Die Daten werden nicht an Dritte verkauft.
              {process.env.NEXT_PUBLIC_FORMSPREE_ID && " Die Übermittlung des Formulars erfolgt über den Dienst Formspree Inc., USA."}
            </p>
            <h3>Hosting und Server-Logfiles</h3>
            <p>
              Diese Website wird bei {legal.hostingProvider} gehostet. Beim Aufruf werden technisch notwendige Daten wie
              IP-Adresse, Datum und Uhrzeit, Browser und aufgerufene Seite in Logfiles gespeichert. Diese Daten dienen der
              Sicherheit und dem stabilen Betrieb der Website. Eine Übermittlung in die USA ist dabei möglich.
            </p>
            <h3>Cookies und Tracking</h3>
            <p>
              Diese Website verwendet keine Tracking-Cookies und keine Analyse-Tools. Schriften werden lokal ausgeliefert,
              es werden keine Daten an Google Fonts übertragen.
            </p>
            <h3>Deine Rechte</h3>
            <p>
              Du hast jederzeit das Recht auf Auskunft, Berichtigung und Löschung deiner Personendaten. Schreib mir dazu
              einfach an {contact.email}.
            </p>
            <p className="mt-6 text-sm text-muted">Stand: {legal.lastUpdated}</p>
          </section>
        </div>
      </div>
    </>
  );
}
