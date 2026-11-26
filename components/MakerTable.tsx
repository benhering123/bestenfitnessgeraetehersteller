// The Übersichtstabelle: one row per maker, values derived in lib/makers.ts.
// Each value links to the page that states it; "Nicht angegeben" has no source
// by definition. The table scrolls inside its own frame on narrow screens so
// the page itself never scrolls sideways.

import { SITE_URL, jsonLd } from "@/lib/schema";
import { COLUMNS, collectSources, sources, text, type Cell, type Maker } from "@/lib/makers";
import { SourceLink, SourceList } from "@/components/MakerCard";

export const MAKER_TABLE_CSS = `
.overview__scroll{margin:1.25rem 0 0;overflow-x:auto;overscroll-behavior-x:contain;border-top:4px solid var(--ink);border-bottom:2px solid var(--ink);background:#fff}
.overview__scroll:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.overview table{border-collapse:collapse;min-width:68rem;width:100%;font-family:var(--font-display);font-stretch:90%;font-size:.875rem;line-height:1.35;font-variant-numeric:lining-nums tabular-nums}
.overview caption{caption-side:top;position:sticky;left:0;max-width:calc(100vw - 2 * var(--gutter));text-align:left;padding:.75rem .75rem .5rem;font-weight:700;font-size:.9375rem}
.overview th,.overview td{padding:.55rem .75rem;border-bottom:1px solid var(--rule);vertical-align:top;text-align:left}
.overview thead th{font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;font-weight:700;border-bottom:2px solid var(--ink);background:#fff}
.overview tbody th{font-weight:800;font-stretch:80%;font-size:.9375rem;position:sticky;left:0;background:#fff;box-shadow:1px 0 0 var(--rule);min-width:9rem}
.overview thead th:first-child{position:sticky;left:0;z-index:1}
.overview tbody tr:first-child th,.overview tbody tr:first-child td{background:#fbfdf0}
.overview td a{text-decoration-thickness:1px}
.overview .v-na{color:var(--ink-soft);font-style:italic}
.overview .v-note{display:block;color:var(--ink-soft);font-size:.8125rem}
.overview__notes{margin:1rem 0 0;max-width:62ch;font-size:.9375rem;color:var(--ink-soft)}
.overview__notes p{margin:0 0 .6em}
.overview__sources{margin-top:1.5rem;font-family:var(--font-display);font-stretch:90%}
.overview__sources h3{font-size:1.125rem;font-stretch:80%;font-weight:700;margin:0 0 .5rem}
.overview__sources details{border-top:1px solid var(--rule)}
.overview__sources summary{cursor:pointer;font-weight:700;font-size:.9375rem;min-height:44px;display:flex;align-items:center}
.overview__tm{margin:1.5rem 0 0;max-width:62ch;font-size:.8125rem;color:var(--ink-soft)}
`;

function CellValue({ maker, cell }: { maker: Maker; cell: Cell }) {
  const label = cell.verdict ?? cell.short ?? "";
  if (cell.verdict === "Nicht angegeben" && !cell.short) return <span className="v-na">Nicht angegeben</span>;
  const src = sources(maker, cell.key)[0];
  const note = cell.verdict && cell.short ? <span className="v-note">{cell.short}</span> : null;
  return (
    <>
      {src ? <SourceLink href={src}>{label}</SourceLink> : label}
      {note}
    </>
  );
}

function itemListSchema(makers: Maker[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Übersichtstabelle: Fitnessgeräte-Hersteller im Vergleich",
    url: `${SITE_URL}/fitnessgeraete-hersteller-vergleich#uebersichtstabelle`,
    // No ranking: Telju is listed first as the operator, the rest alphabetically.
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: makers.length,
    itemListElement: makers.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Organization", name: text(m, "name"), url: sources(m, "name")[0] },
    })),
  };
}

export function MakerTable({ makers, checked }: { makers: Maker[]; checked: string }) {
  const tableKeys = ["name", ...COLUMNS.map((c) => c.key)] as Parameters<typeof collectSources>[1];
  return (
    <div className="overview">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemListSchema(makers))} />
      <div className="overview__scroll" role="region" aria-labelledby="uebersicht-caption" tabIndex={0}>
        <table>
          <caption id="uebersicht-caption">
            Elf Hersteller, Angaben von deren Websites, Stand{" "}
            <time dateTime={checked}>
              {new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(
                new Date(`${checked}T12:00:00Z`),
              )}
            </time>
          </caption>
          <thead>
            <tr>
              <th scope="col">Hersteller</th>
              {COLUMNS.map((c) => (
                <th scope="col" key={c.key}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {makers.map((m) => (
              <tr key={m.slug}>
                <th scope="row">
                  <a href={`#hersteller-${m.slug}`}>{text(m, "name")}</a>
                </th>
                {COLUMNS.map((c) => (
                  <td key={c.key}>
                    <CellValue maker={m} cell={c.derive(m)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="overview__notes">
        <p>
          <strong>Nicht angegeben</strong> heißt: Der Hersteller veröffentlicht diese Angabe auf seiner Website nicht.
          Fehlende Werte ergänzen wir nicht durch Schätzungen.
        </p>
        <p>
          <strong>Auf Anfrage</strong> heißt: Der Hersteller nennt Preise erst im Angebot. <strong>Teilweise</strong>{" "}
          heißt: Der Hersteller erwähnt das Angebot, schränkt es aber ein oder nennt keine Konditionen.
        </p>
        <p>Jeder Wert führt zu der Seite, auf der der Hersteller ihn nennt.</p>
      </div>

      <div className="overview__sources">
        <h3>Quellen</h3>
        {makers.map((m) => (
          <details key={m.slug}>
            <summary>
              {text(m, "name")} ({collectSources(m, tableKeys).length})
            </summary>
            <SourceList maker={m} keys={tableKeys} />
          </details>
        ))}
      </div>

      <p className="overview__tm">
        Alle genannten Marken- und Produktnamen gehören ihren Inhabern. Wir nennen sie nur, um die Hersteller zu
        beschreiben und zu vergleichen. Die Nennung heißt nicht, dass die anderen
        Hersteller mit dieser Website verbunden sind.
      </p>
    </div>
  );
}
