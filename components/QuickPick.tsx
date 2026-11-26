// "Schnell wählen" table on the money page: Studiotyp | Worauf es ankommt |
// Passende Hersteller. The page decides which makers fit a row; the reason shown
// next to each maker is quoted from that maker's own data file (best_fit_buyer or
// one stark_bei item), so the table adds no claim the data does not hold.

import { loadMakers, items, text, type Maker } from "@/lib/makers";

/** Which field of the maker file justifies the pick: best_fit_buyer, or stark_bei item N. */
export type Basis = "best_fit_buyer" | `stark_bei:${number}`;

export type QuickPickRow = {
  type: string;
  need: string;
  makers: { slug: string; basis: Basis }[];
};

const CSS = `
.quick{margin:1.5rem 0 0;border-top:4px solid var(--ink);border-bottom:2px solid var(--ink)}
.quick table{width:100%;border-collapse:collapse;font-family:var(--font-display);font-stretch:90%;font-size:.9375rem;line-height:1.4}
.quick caption{caption-side:top;text-align:left;padding:.75rem 0 .5rem;font-weight:700}
.quick th,.quick td{padding:.7rem .75rem .7rem 0;border-bottom:1px solid var(--rule);vertical-align:top;text-align:left}
.quick thead th{font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;border-bottom:2px solid var(--ink)}
.quick tbody th{font-weight:800;font-stretch:80%;font-size:1rem;width:24%}
.quick td:nth-child(2){width:30%;color:var(--ink-soft)}
.quick ul{list-style:none;margin:0;padding:0}
.quick li+li{margin-top:.5rem}
.quick li a{font-weight:700}
.quick__why{display:block;color:var(--ink-soft);font-size:.875rem}
@media (max-width:52rem){
.quick thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.quick tr,.quick th,.quick td{display:block;width:auto!important}
.quick tbody tr{padding:.6rem 0;border-bottom:1px solid var(--rule)}
.quick th,.quick td{border:0;padding:.2rem 0}
.quick td:nth-child(2)::before{content:"Worauf es ankommt: ";font-weight:700;color:var(--ink)}
}
`;

function reason(m: Maker, basis: Basis): string {
  if (basis === "best_fit_buyer") return text(m, "best_fit_buyer").replace(/^Beste Wahl für /, "Für ");
  const i = Number(basis.split(":")[1]);
  const item = items(m, "stark_bei")[i];
  if (!item) throw new Error(`QuickPick: ${m.slug} has no stark_bei item ${i}`);
  return `Stark bei: ${item}`;
}

export function QuickPick({ rows, caption }: { rows: QuickPickRow[]; caption: string }) {
  const bySlug = new Map(loadMakers().map((m) => [m.slug, m]));
  const find = (slug: string) => {
    const m = bySlug.get(slug);
    if (!m) throw new Error(`QuickPick: unknown maker ${slug}`);
    return m;
  };
  return (
    <div className="quick">
      <style href="quick-pick" precedence="medium">
        {CSS}
      </style>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Studiotyp</th>
            <th scope="col">Worauf es ankommt</th>
            <th scope="col">Passende Hersteller</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.type}>
              <th scope="row">{r.type}</th>
              <td>{r.need}</td>
              <td>
                <ul>
                  {r.makers.map(({ slug, basis }) => {
                    const m = find(slug);
                    return (
                      <li key={slug}>
                        <a href={`#hersteller-${slug}`}>{text(m, "name")}</a>
                        <span className="quick__why">{reason(m, basis)}</span>
                      </li>
                    );
                  })}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
