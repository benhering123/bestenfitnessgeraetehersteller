import type { Metadata } from "next";
import { Byline } from "@/components/Byline";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Angaben nach § 5 DDG: Telju Fitness BeNeLux B.V., Moerdijk (NL), KvK 92601855, USt-IdNr. NL866112881B01.",
  alternates: { canonical: "/impressum" },
};

// Date this page's content last changed. Shown in the byline and used as the
// sitemap lastModified (app/sitemap.ts reads this constant).
const dateModified = "2026-11-30";

// Legal pages read as protocol rows: the heading in the left column, the entry on the right.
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
.ledger__row:last-child { border-bottom: 2px solid var(--ink); }
.ledger__row h2 {
  font-size: 1.0625rem;
  font-stretch: 80%;
  font-weight: 800;
  line-height: 1.25;
}
.ledger__row p, .ledger__row ul { margin: 0 0 0.75em; max-width: 62ch; hyphens: auto; }
.ledger__row p:last-child, .ledger__row ul:last-child { margin-bottom: 0; }
.ledger__row ul { padding-left: 1.1rem; }
.ledger__value { font-variant-numeric: lining-nums tabular-nums; }
@media (max-width: 52rem) {
  .ledger__row { grid-template-columns: 1fr; }
}
`;

export default function ImpressumPage() {
  return (
    <article className="issue">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Impressum", path: "/impressum" }]))} />
      <style>{css}</style>
      <header className="issue__head">
        <h1 className="issue__title">Impressum</h1>
        <Byline author="Redaktion" checked={dateModified} />
      </header>

      <div className="issue__lede">
        <p>
          Hier stehen die Angaben nach § 5 DDG. Betreiber dieser Seite ist Telju Fitness BeNeLux B.V., einer
          der Hersteller, die wir hier vergleichen.
        </p>
      </div>

      <div className="ledger">
        <section className="ledger__row">
          <h2>Anbieter (Angaben nach § 5 DDG)</h2>
          <p>
            Telju Fitness BeNeLux B.V.
            <br />
            Havenkant 2
            <br />
            4781 AA Moerdijk
            <br />
            Niederlande
          </p>
        </section>

        <section className="ledger__row">
          <h2>Vertretung</h2>
          <p>Vertretungsberechtigte Geschäftsführer sind Damian Stal und Jan Willem van der Klis.</p>
        </section>

        <section className="ledger__row">
          <h2>Kontakt</h2>
          <p className="ledger__value">
            Telefon: <a href="tel:+31618484802">+31 6 18484802</a> (Montag bis Samstag, 08:00 bis 19:00 Uhr)
            <br />
            E-Mail: <a href="mailto:info@telju.de">info@telju.de</a>
          </p>
        </section>

        <section className="ledger__row">
          <h2>Register</h2>
          <p className="ledger__value">
            Kamer van Koophandel (niederländisches Handelsregister), KvK-Nummer 92601855
          </p>
        </section>

        <section className="ledger__row">
          <h2>USt-IdNr.</h2>
          <p className="ledger__value">NL866112881B01</p>
        </section>

        <section className="ledger__row">
          <h2>Verantwortlich nach § 18 Abs. 2 MStV</h2>
          <p>
            Ben Heringhaus, Telju Fitness BeNeLux B.V.
            <br />
            Havenkant 2
            <br />
            4781 AA Moerdijk
            <br />
            Niederlande
          </p>
        </section>

        <section className="ledger__row">
          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Diese Seite richtet sich an Studiobetreiber, also an Unternehmen. Zur Teilnahme an einem
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir weder verpflichtet
            noch bereit.
          </p>
        </section>

        <section className="ledger__row">
          <h2>Haftung für Inhalte und Links</h2>
          <p>
            Der Vergleich stützt sich auf Angaben, die die Hersteller selbst veröffentlicht haben, und nennt
            zu jeder Angabe Quelle und Prüfdatum. Ändert ein Hersteller seine Daten, kann eine Angabe bis zur
            nächsten Prüfung veraltet sein.
          </p>
          <p>
            Für verlinkte fremde Seiten sind deren Betreiber verantwortlich. Hinweise auf Fehler oder
            rechtswidrige Inhalte prüfen wir umgehend.
          </p>
        </section>

        <section className="ledger__row">
          <h2>Urheberrecht</h2>
          <p>
            Texte und Tabellen dieser Seite stammen von der Redaktion. Wer sie über ein kurzes Zitat hinaus
            nutzen möchte, fragt bitte vorher unter <a href="mailto:info@telju.de">info@telju.de</a>.
          </p>
        </section>
      </div>
    </article>
  );
}
