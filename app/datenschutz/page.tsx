import type { Metadata } from "next";
import Link from "next/link";
import { Byline, formatDate } from "@/components/Byline";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Welche Daten beim Besuch anfallen: Hosting bei Vercel, Reichweitenmessung ohne Cookies mit Vercel Web Analytics, Kontaktformular über Formspree.",
  alternates: { canonical: "/datenschutz" },
};

// Date this page's content last changed. Shown in the byline and used as the
// sitemap lastModified (app/sitemap.ts reads this constant).
const dateModified = "2026-11-27";

const css = `
.ledger {
  max-width: var(--max);
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.5rem) var(--gutter) clamp(3rem, 7vw, 5.5rem);
}
.ledger__row {
  display: grid;
  grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
  gap: 0.5rem 2.5rem;
  border-top: 2px solid var(--ink);
  padding: 1rem 0 1.4rem;
}
.ledger__row:last-of-type { border-bottom: 2px solid var(--ink); }
.ledger__row h2 { font-size: 1.0625rem; font-stretch: 80%; font-weight: 800; line-height: 1.25; }
.ledger__row p, .ledger__row ul { margin: 0 0 0.75em; max-width: 62ch; hyphens: auto; }
.ledger__row p:last-child, .ledger__row ul:last-child { margin-bottom: 0; }
.ledger__row ul { padding-left: 1.1rem; }
.ledger__pending { outline: 1px dashed var(--ink-soft); outline-offset: 2px; padding: 0 0.2em; }
.ledger__stand {
  margin: 1.25rem 0 0; font-family: var(--font-display); font-stretch: 90%;
  font-size: 0.875rem; color: var(--ink-soft);
}
@media (max-width: 52rem) {
  .ledger__row { grid-template-columns: 1fr; }
}
`;

export default function DatenschutzPage() {
  return (
    <article className="issue">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Datenschutz", path: "/datenschutz" }]))} />
      <style>{css}</style>
      <header className="issue__head">
        <h1 className="issue__title">Datenschutzerklärung</h1>
        <Byline author="Redaktion" checked={dateModified} />
      </header>

      <div className="issue__lede">
        <p>
          Diese Erklärung zeigt, welche Daten beim Besuch dieser Seite anfallen und wer sie verarbeitet. Ihre
          Rechte stehen am Ende.
        </p>
      </div>

      <div className="ledger">
        <section className="ledger__row">
          <h2>Verantwortlicher</h2>
          <div>
            <p>
              Telju Fitness BeNeLux B.V., Havenkant 2, 4781 AA Moerdijk, Niederlande. Telefon:{" "}
              <a href="tel:+31618484802">+31 6 18484802</a>, E-Mail:{" "}
              <a href="mailto:info@telju.de">info@telju.de</a>.
            </p>
            <p>Fragen zum Datenschutz richten Sie an dieselbe Adresse: info@telju.de.</p>
          </div>
        </section>

        <section className="ledger__row">
          <h2>Hosting bei Vercel</h2>
          <div>
            <p>
              Die Seiten liegen bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Damit Ihr
              Browser eine Seite erhält, verarbeitet Vercel die Daten Ihrer Anfrage, darunter Ihre IP-Adresse.
            </p>
            <p>
              Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Vercels Vertrag zur
              Auftragsverarbeitung nutzt zudem die EU-Standardvertragsklauseln (Beschluss 2021/914 der
              EU-Kommission). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </div>
        </section>

        <section className="ledger__row">
          <h2>Reichweitenmessung mit Vercel Web Analytics</h2>
          <div>
            <p>
              Wir zählen Besuche mit Vercel Web Analytics, das keine Cookies setzt. Das Werkzeug erkennt einen
              Besuch an einem Hashwert, den es aus der eingehenden Anfrage berechnet, und verwirft die Sitzung
              nach 24 Stunden.
            </p>
            <p>Vercel erfasst dabei diese Angaben:</p>
            <ul>
              <li>Zeitpunkt des Aufrufs</li>
              <li>aufgerufene Seite und verweisende Seite (Referrer)</li>
              <li>Land, Region und Stadt</li>
              <li>Betriebssystem und Browser, jeweils mit Version</li>
              <li>Gerätetyp</li>
            </ul>
            <p>
              Ein Profil über andere Websites hinweg legt Vercel daraus nicht an. Rechtsgrundlage ist Art. 6
              Abs. 1 lit. f DSGVO. Unser Interesse: Wir wollen wissen, welche Seiten gelesen werden.
            </p>
          </div>
        </section>

        <section className="ledger__row">
          <h2>Kontaktformular über Formspree</h2>
          <div>
            <p>
              Das <Link href="/kontakt">Kontaktformular</Link> sendet Ihre Eingaben direkt aus Ihrem Browser an
              Formspree, Inc. (USA, team@formspree.io). Formspree arbeitet für uns als Auftragsverarbeiter und
              leitet die Anfrage per E-Mail an uns weiter. Diese Website selbst speichert nichts.
            </p>
            <p>
              Das Formular fragt Name, Unternehmen, E-Mail, Telefon (Pflichtfeld) und Nachricht ab, dazu
              optional die Hersteller, die Sie gerade vergleichen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
              DSGVO, weil Sie vor einem möglichen Vertrag bei uns anfragen.{" "}
              Die Übermittlung in die USA stützt Formspree nach eigener Angabe auf die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
            </p>
          </div>
        </section>

        <section className="ledger__row">
          <h2>Keine Cookies, keine Werbenetzwerke</h2>
          <p>
            Wir haben diese Seite so gebaut, dass sie keine eigenen Cookies setzt und keine Werbetracker lädt.
          </p>
        </section>

        <section className="ledger__row">
          <h2>Speicherdauer</h2>
          <p>
            Vercel Web Analytics verwirft eine Besuchssitzung nach 24 Stunden. Ihre Anfrage bewahren wir nur so
            lange auf, wie wir sie bearbeiten. Folgt daraus ein Vertrag oder gilt eine gesetzliche
            Aufbewahrungspflicht, behalten wir sie entsprechend länger.
          </p>
        </section>

        <section className="ledger__row">
          <h2>Ihre Rechte</h2>
          <div>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
              Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Eine E-Mail an{" "}
              <a href="mailto:info@telju.de">info@telju.de</a> genügt.
            </p>
            <p>
              Beschweren können Sie sich bei einer Aufsichtsbehörde. Für uns als niederländisches Unternehmen
              ist die Autoriteit Persoonsgegevens federführend zuständig. Sie können sich aber auch an die
              Behörde in Ihrem Bundesland wenden.
            </p>
          </div>
        </section>

        <p className="ledger__stand">
          Stand: <time dateTime={dateModified}>{formatDate(dateModified)}</time>
        </p>
      </div>
    </article>
  );
}
