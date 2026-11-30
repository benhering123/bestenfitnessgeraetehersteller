import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/components/Byline";
import { AUTHOR_PATH, breadcrumbSchema, jsonLd, profilePageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Ben Heringhaus, Autor",
  description:
    "Ben Heringhaus ist CEO von Telju Fitness Deutschland und schreibt den Herstellervergleich. Werdegang, Coaching-Hintergrund und Profile.",
  alternates: { canonical: AUTHOR_PATH },
};

// Date this page's content last changed. Shown under the role line, used as the
// ProfilePage dateModified and as the sitemap lastModified (app/sitemap.ts reads
// this constant).
const dateModified = "2026-11-26";

const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ben-heringhaus-980675b9/" },
  { label: "Instagram", href: "https://www.instagram.com/ben_powerhaus/" },
  { label: "YouTube", href: "https://www.youtube.com/@benpowerhaus" },
  { label: "TikTok", href: "https://www.tiktok.com/@ben_powerhaus" },
  { label: "Powerhaus", href: "https://www.powerhaus.nl/over-mij/" },
  { label: "Profil auf telju.de", href: "https://www.telju.de/ueber-uns/ben-heringhaus" },
];

const CSS = `
.crumbs{max-width:var(--max);margin:0 auto;padding:1.25rem var(--gutter) 0;font-family:var(--font-display);font-stretch:85%;font-size:.875rem;color:var(--ink-soft)}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem .5rem}
.crumbs li+li::before{content:"/";margin-right:.5rem;color:var(--rule)}
.author{max-width:var(--max);margin:0 auto;padding:clamp(1.75rem,4vw,2.75rem) var(--gutter) clamp(3rem,7vw,5.5rem)}
.author>*{max-width:62ch}
.author p{margin:0 0 1em;hyphens:auto}
.author .domain{hyphens:manual;overflow-wrap:anywhere}
.author__lede{font-size:clamp(1.25rem,2.2vw,1.5rem);line-height:1.45}
.author h2{font-size:clamp(1.4rem,3vw,2rem);font-stretch:75%;font-weight:800;line-height:1.1;margin:clamp(2.25rem,5vw,3.5rem) 0 .9rem;padding-top:.7rem;border-top:4px solid var(--ink);max-width:none}
.author__profiles{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;font-family:var(--font-display);font-stretch:85%;font-weight:600}
.author__role{margin:1.25rem 0 0;padding-top:.7rem;border-top:4px solid var(--ink);font-family:var(--font-display);font-stretch:90%;font-size:.9375rem;color:var(--ink-soft)}
.author__stand{display:block;margin-top:.35rem}
`;

export default function BenHeringhaus() {
  return (
    <article className="issue">
      <style href="autor" precedence="medium">
        {CSS}
      </style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          profilePageSchema(dateModified),
          breadcrumbSchema([
            { name: "Über uns", path: "/ueber-uns" },
            { name: "Ben Heringhaus", path: AUTHOR_PATH },
          ]),
        ])}
      />

      <nav className="crumbs" aria-label="Brotkrümelnavigation">
        <ol>
          <li>
            <Link href="/">Startseite</Link>
          </li>
          <li>
            <Link href="/ueber-uns">Über uns</Link>
          </li>
          <li aria-current="page">Ben Heringhaus</li>
        </ol>
      </nav>

      <header className="issue__head">
        <h1 className="issue__title">Ben Heringhaus</h1>
        <p className="author__role">
          CEO von Telju Fitness Deutschland · Autor des Herstellervergleichs · Betrieben von Telju Fitness
          BeNeLux B.V., einem der verglichenen Hersteller.
          <span className="author__stand">
            Stand: <time dateTime={dateModified}>{formatDate(dateModified)}</time>
          </span>
        </p>
      </header>

      <div className="author">
        <p className="author__lede">
          Ben Heringhaus ist CEO von Telju Fitness Deutschland und schreibt die Texte auf{" "}
          <span className="domain">bestenfitnessgerätehersteller.de</span>.
        </p>

        <h2>Wer ist Ben Heringhaus?</h2>
        <p>
          Ben Heringhaus leitet seit Juni 2025 als CEO Telju Fitness Deutschland. Er verantwortet
          Vertrieb und Markteinführung in Deutschland, Österreich und der Schweiz und führt dort das
          operative Geschäft.
        </p>
        <p>
          Von Januar bis Juni 2025 war er Digital Director der Telju Fitness BeNeLux B.V. In dieser
          Rolle baute er Websites und 3D-Werkzeuge auf und betreute die gewerblichen Kunden in den
          Niederlanden und Belgien.
        </p>

        <h2>Woher kommt sein Blick auf Fitnessgeräte?</h2>
        <p>
          Seit Juli 2023 coacht Ben Heringhaus unter dem Namen Powerhaus Kraftsportler nach
          wissenschaftlichen Grundsätzen. Er hat über hundert Athletinnen und Athleten betreut, vom
          Einsteiger bis zum Wettkampf-Bodybuilder. Ausgebildet wurde er bei NL Actief, J3
          University, Hypertrophy Coach University und FH91.
        </p>
        <p>
          Aus diesem Training stammen seine Maßstäbe für ein gewerbliches Gerät. Er schaut zuerst,
          wie schwer der Stapel ist und wie sauber der Hebel läuft. Danach prüft er, ob am Griff
          dasselbe Gewicht ankommt, das am Stapel steckt.
        </p>

        <h2>Warum schreibt er diesen Vergleich?</h2>
        <p>
          Ben Heringhaus arbeitet für einen der elf Hersteller, die dieser Vergleich gegenüberstellt.
          Er ist also Partei, und die Seite sagt das offen. Jede Angabe zu einem anderen Hersteller
          trägt darum eine Quelle und ein Prüfdatum.
        </p>
        <p>
          Statt Noten vergibt der <Link href="/">Herstellervergleich</Link> Etiketten für die echten
          Stärken jedes Herstellers. Wer hinter Telju Fitness steht, lesen Sie unter{" "}
          <Link href="/ueber-uns">Über uns</Link>. Fragen zu Ihrem Studio beantwortet Ben über
          das <Link href="/kontakt">Kontaktformular</Link> innerhalb von 24 Stunden.
        </p>

        <h2>Profile</h2>
        <ul className="author__profiles">
          {PROFILES.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noopener me">
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
