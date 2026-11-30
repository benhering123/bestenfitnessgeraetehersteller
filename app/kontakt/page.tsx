import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/Byline";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbSchema, jsonLd, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Den Herstellervergleich mit dem Betreiber besprechen: Anfrage für Neubau, zweiten Standort oder Umbau. Antwort innerhalb von 24 Stunden.",
  alternates: { canonical: "/kontakt" },
};

// Date this page's content last changed. Shown in the byline and used as the
// sitemap lastModified (app/sitemap.ts reads this constant).
const dateModified = "2026-11-27";

// Page-local styles: the contact layout only exists on this route.
const css = `
.desk {
  max-width: var(--max);
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.5rem) var(--gutter) clamp(3rem, 7vw, 5.5rem);
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  gap: 2.5rem clamp(2rem, 5vw, 4.5rem);
  align-items: start;
}
.desk__note {
  border-top: 4px solid var(--ink);
  padding-top: 0.9rem;
  position: sticky;
  top: 1.5rem;
}
.desk__note h2 {
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  font-stretch: 75%;
  font-weight: 800;
  line-height: 1.05;
}
.desk__note h2 mark { white-space: normal; }
.desk__note p { margin: 0.75rem 0 0; color: var(--ink-soft); hyphens: auto; }
.desk__note dl { margin: 1.25rem 0 0; font-family: var(--font-display); font-stretch: 90%; }
.desk__note dt {
  font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--ink-soft); margin-top: 0.8rem;
}
.desk__note dd { margin: 0.1rem 0 0; font-size: 1.05rem; font-weight: 600; font-variant-numeric: lining-nums; }

.enquiry { display: grid; gap: 1.4rem; }
.enquiry__row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.4rem 2rem; }
.enquiry__field { display: grid; gap: 0.3rem; }
.enquiry__label {
  font-family: var(--font-display); font-stretch: 85%; font-weight: 700; font-size: 0.9375rem;
}
.enquiry__optional { font-weight: 400; color: var(--ink-soft); }
.enquiry__hint { font-size: 0.875rem; color: var(--ink-soft); }
.enquiry input,
.enquiry textarea {
  font: inherit;
  font-size: 1rem;
  color: var(--ink);
  background: #fff;
  border: 0;
  border-bottom: 2px solid var(--ink);
  border-radius: 0;
  padding: 0.6rem 0.7rem;
  min-height: 44px;
  width: 100%;
}
.enquiry textarea { border: 2px solid var(--ink); resize: vertical; }
.enquiry input:focus-visible,
.enquiry textarea:focus-visible { outline: 3px solid var(--marker); outline-offset: 0; }
.enquiry__trap { position: absolute; left: -9999px; width: 1px; height: 1px; }
.enquiry__privacy { margin: 0; font-size: 0.9375rem; color: var(--ink-soft); max-width: 60ch; }
.enquiry__failed {
  margin: 0; padding: 0.75rem 1rem; border: 2px solid var(--ink); background: #fff;
}
.enquiry__send {
  justify-self: start;
  font-family: var(--font-display); font-stretch: 85%; font-weight: 800; font-size: 1.0625rem;
  color: var(--on-green); background: var(--green);
  border: 0; padding: 0.85rem 1.6rem; min-height: 48px; cursor: pointer;
  box-shadow: inset 0 -6px 0 var(--marker);
  transition: background-color 160ms ease-out;
  touch-action: manipulation;
}
.enquiry__send:hover { background: var(--green-deep); }
.enquiry__send:disabled { opacity: 0.7; cursor: progress; }
.enquiry__done {
  margin: 0; padding: 1.25rem 1.4rem; background: var(--green); color: var(--on-green);
  font-size: 1.125rem; border-bottom: 6px solid var(--marker);
}
@media (max-width: 52rem) {
  .desk { grid-template-columns: 1fr; }
  .desk__note { position: static; order: -1; }
  .enquiry__row { grid-template-columns: 1fr; }
}
`;

export default function KontaktPage() {
  return (
    <article className="issue">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Kontakt", path: "/kontakt" }]))} />
      <style>{css}</style>
      <header className="issue__head">
        <h1 className="issue__title">Den Vergleich mit dem Betreiber besprechen</h1>
        <Byline author="Redaktion" checked={dateModified} />
      </header>

      <div className="issue__lede">
        <p>
          Schreiben Sie uns, wenn Sie ein neues Studio oder einen zweiten Standort planen und den
          Herstellervergleich vorher mit jemandem durchgehen möchten. Für einen Umbau gilt dasselbe.
        </p>
        <p>
          Ihre Anfrage geht an Telju Fitness BeNeLux B.V. Telju ist selbst einer der Hersteller in diesem
          Vergleich. Wir sagen das vorab, damit Sie unsere Antwort richtig einordnen können.
        </p>
      </div>

      <div className="desk">
        <ContactForm
          copy={{
            makersLabel: "Welche Hersteller vergleichen Sie gerade?",
            makersHint: "Wenn Sie die Marken nennen, geht unsere Antwort gezielt auf diese ein.",
            privacyNote: (
              <>
                Ihre Angaben gehen an Formspree, das sie als Auftragsverarbeiter per E-Mail an uns
                weiterleitet. Diese Website speichert davon nichts (mehr dazu in der{" "}
                <Link href="/datenschutz">Datenschutzerklärung</Link>).
              </>
            ),
            success: "Danke, Ihre Anfrage ist bei uns angekommen. Sie hören innerhalb von 24 Stunden von uns.",
            failure:
              "Das Senden hat nicht geklappt. Bitte rufen Sie uns unter +31 6 18484802 an oder schreiben Sie an info@telju.de.",
          }}
        />

        <aside className="desk__note" aria-labelledby="antwortzeit">
          <h2 id="antwortzeit">
            <mark>Antwort innerhalb von 24 Stunden</mark>
          </h2>
          <p>Auf jede Anfrage antworten wir innerhalb von 24 Stunden.</p>
          <dl>
            <dt>Telefon</dt>
            <dd>
              <a href="tel:+31618484802">+31 6 18484802</a>
            </dd>
            <dt>Erreichbar</dt>
            <dd>Montag bis Samstag, 08:00 bis 19:00 Uhr</dd>
            <dt>E-Mail</dt>
            <dd>
              <a href="mailto:info@telju.de">info@telju.de</a>
            </dd>
          </dl>
        </aside>
      </div>
    </article>
  );
}
