import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Byline } from "@/components/Byline";
import * as about from "@/content/ueber-uns.mdx";
import {
  breadcrumbSchema,
  faqPageSchema,
  jsonLd,
  organizationSchema,
  type Faq,
} from "@/lib/schema";

// @types/mdx only types the default export, so the named exports of the MDX
// file are typed here.
type AboutExports = {
  default: (props: Record<string, unknown>) => ReactNode;
  factsLead: string;
  facts: { term: string; detail: ReactNode }[];
  faqs: Faq[];
};

const { default: Content, factsLead, facts, faqs } = about as unknown as AboutExports;

// Date this page's content (this file or content/ueber-uns.mdx) last changed.
// Shown in the byline and used as the sitemap lastModified (app/sitemap.ts reads
// this constant).
const dateModified = "2026-11-30";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Wer hinter dem Herstellervergleich steht: Telju Fitness, Hersteller von Studiogeräten seit 1985. Angebot, Team, Ablauf und 16 Fakten mit Prüfdatum.",
  alternates: { canonical: "/ueber-uns" },
};

const CSS = `
.crumbs{max-width:var(--max);margin:0 auto;padding:1.25rem var(--gutter) 0;font-family:var(--font-display);font-stretch:85%;font-size:.875rem;color:var(--ink-soft)}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem .5rem}
.crumbs li+li::before{content:"/";margin-right:.5rem;color:var(--rule)}
.about{max-width:var(--max);margin:0 auto;padding:clamp(1.75rem,4vw,2.75rem) var(--gutter) clamp(3rem,7vw,5.5rem)}
.about>*{max-width:62ch}
.about p,.about li{hyphens:auto}
.about p{margin:0 0 1em}
.about .about__value{font-size:clamp(1.25rem,2.2vw,1.5rem);line-height:1.45;max-width:40ch}
.about h2{font-size:clamp(1.6rem,3.4vw,2.4rem);font-stretch:72%;font-weight:800;line-height:1.05;letter-spacing:-.01em;margin:clamp(2.75rem,6vw,4.25rem) 0 1rem;padding-top:.75rem;border-top:4px solid var(--ink);max-width:none}
.about h3{font-size:clamp(1.125rem,2vw,1.3rem);font-stretch:80%;font-weight:700;margin:1.75rem 0 .4rem}
.about ul,.about ol{padding-left:1.25rem;margin:0 0 1em}
.about li{margin-bottom:.4em}
.about li::marker{font-family:var(--font-display);font-weight:700}
.facts{margin:1.5rem 0 0;max-width:none;border-top:3px solid var(--ink)}
.facts>div{display:grid;grid-template-columns:minmax(9rem,14rem) 1fr;gap:.25rem 2rem;padding:.75rem 0;border-bottom:1px solid var(--rule)}
.facts dt{font-family:var(--font-display);font-stretch:80%;font-weight:700;font-size:.8125rem;letter-spacing:.08em;text-transform:uppercase;padding-top:.2rem}
.facts dd{margin:0;max-width:62ch;hyphens:auto}
.faq h3{margin-top:1.5rem}
.about .domain,.faq p{hyphens:manual;overflow-wrap:anywhere}
@media (max-width:52rem){.facts>div{grid-template-columns:1fr}}
`;

export default function UeberUns() {
  return (
    <article className="issue">
      <style href="ueber-uns" precedence="medium">
        {CSS}
      </style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          organizationSchema(),
          faqPageSchema(faqs),
          breadcrumbSchema([{ name: "Über uns", path: "/ueber-uns" }]),
        ])}
      />

      <nav className="crumbs" aria-label="Brotkrümelnavigation">
        <ol>
          <li>
            <Link href="/">Startseite</Link>
          </li>
          <li aria-current="page">Über uns</li>
        </ol>
      </nav>

      <header className="issue__head">
        <h1 className="issue__title">Über uns: Telju Fitness, Betreiber dieses Herstellervergleichs</h1>
        <Byline author="Ben Heringhaus" checked={dateModified} />
      </header>

      <div className="about">
        <Content />

        <h2 id="fakten">Fakten auf einen Blick</h2>
        <p>{factsLead}</p>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>

        <h2 id="faq">Häufige Fragen</h2>
        <div className="faq">
          {faqs.map((f) => (
            <section key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
