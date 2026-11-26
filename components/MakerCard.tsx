// One card per maker on the money page. Every line comes from the maker's data
// file; the card adds labels and links, never facts.

import type { ReactNode } from "react";
import {
  CORRECTION_EMAIL,
  collectSources,
  correctionUrl,
  description,
  items,
  priceLine,
  relFor,
  sourceLabel,
  sources,
  text,
  type Maker,
} from "@/lib/makers";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(`${iso}T12:00:00Z`));
}

/** Outbound source link: nofollow for every maker except telju.de, always a new tab. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel={relFor(href)}>
      {children}
    </a>
  );
}

/** The ordered source list used on cards and under the table. */
export function SourceList({ maker, keys }: { maker: Maker; keys?: Parameters<typeof collectSources>[1] }) {
  const list = collectSources(maker, keys);
  return (
    <ol className="sources">
      {list.map((s) => (
        <li key={s.url}>
          <SourceLink href={s.url}>{sourceLabel(s.url)}</SourceLink>{" "}
          <span className="sources__date">geprüft am {formatDate(s.checked)}</span>
        </li>
      ))}
    </ol>
  );
}

export function CorrectionLine({ maker }: { maker: Maker }) {
  const name = text(maker, "name");
  return (
    <p className="maker__fix">
      Korrektur melden:{" "}
      <a href={correctionUrl(maker)} target="_blank" rel="nofollow noopener">
        Datenblatt {name} auf GitHub
      </a>{" "}
      oder per E-Mail an{" "}
      <a href={`mailto:${CORRECTION_EMAIL}?subject=${encodeURIComponent(`Korrektur: ${name}`)}`}>
        {CORRECTION_EMAIL}
      </a>
    </p>
  );
}

export const MAKER_CARD_CSS = `
.makers{list-style:none;margin:1.5rem 0 0;padding:0;display:grid;gap:clamp(2rem,4vw,3rem)}
.maker{border-top:4px solid var(--ink);padding-top:1rem;max-width:62rem}
.maker--lead{border-top-width:8px}
.maker__label{margin:0 0 .6rem;font-family:var(--font-display);font-stretch:85%;font-weight:700;font-size:.9375rem;line-height:1.5}
.maker__label mark{white-space:normal}
.maker__name{font-size:clamp(1.5rem,3vw,2.1rem);font-stretch:72%;font-weight:800;line-height:1.05;letter-spacing:-.01em}
.maker__desc{margin:.4rem 0 1rem;color:var(--ink-soft)}
.maker__facts{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem 2.5rem}
.maker__facts>div{min-width:0}
.maker__facts .maker__price{grid-column:1/-1}
.maker__facts dt{font-family:var(--font-display);font-stretch:80%;font-weight:700;font-size:.8125rem;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.3rem}
.maker__facts dd{margin:0;hyphens:auto;overflow-wrap:break-word}
.maker__facts ul{margin:0;padding-left:1.1rem}
.maker__facts li{margin-bottom:.35em}
.maker__more{margin-top:1rem;font-family:var(--font-display);font-stretch:90%;font-size:.875rem}
.maker__more summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}
.sources{margin:.25rem 0 0;padding-left:1.4rem;font-family:var(--font-display);font-stretch:90%;font-size:.875rem;line-height:1.45}
.sources li{margin-bottom:.4em;overflow-wrap:anywhere}
.sources__date{color:var(--ink-soft);white-space:nowrap}
.maker__fix{margin:.75rem 0 0;font-family:var(--font-display);font-stretch:90%;font-size:.875rem;color:var(--ink-soft);overflow-wrap:anywhere}
.maker__fix a{color:var(--ink)}
@media (max-width:52rem){.maker__facts{grid-template-columns:1fr}}
`;

export function MakerCard({ maker, lead = false }: { maker: Maker; lead?: boolean }) {
  const name = text(maker, "name");
  const price = priceLine(maker);
  const priceSrc = sources(maker, "price_publication")[0];
  const id = `hersteller-${maker.slug}`;
  return (
    <article className={lead ? "maker maker--lead" : "maker"} aria-labelledby={id}>
      <p className="maker__label">
        <mark>{text(maker, "best_fit_buyer")}</mark>
      </p>
      <h3 className="maker__name" id={id}>
        {name}
      </h3>
      <p className="maker__desc">{description(maker)}</p>
      <dl className="maker__facts">
        <div>
          <dt>Stark bei:</dt>
          <dd>
            <ul>
              {items(maker, "stark_bei").map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Weniger geeignet, wenn:</dt>
          <dd>
            <ul>
              {items(maker, "weniger_geeignet_wenn").map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="maker__price">
          <dt>Preis:</dt>
          <dd>
            {price.text}
            {priceSrc && (
              <>
                {" "}
                (<SourceLink href={priceSrc}>Quelle</SourceLink>)
              </>
            )}
          </dd>
        </div>
      </dl>
      <details className="maker__more">
        <summary>Quellen ({collectSources(maker).length})</summary>
        <SourceList maker={maker} />
      </details>
      <CorrectionLine maker={maker} />
    </article>
  );
}
