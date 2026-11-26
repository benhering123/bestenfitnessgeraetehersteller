// Loads data/manufacturers/*.json at build time, validates every file against
// the rules of schema.json, and derives the short values the money page shows.
// Every derived value comes from a field value by an explicit rule below; when
// no rule matches, the page shows a shortened form of the field text instead of
// guessing a Ja or Nein.

import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "data", "manufacturers");
const NA = "nicht angegeben";

export const REPO_DATA_URL =
  "https://github.com/benhering123/bestenfitnessgeraetehersteller/blob/main/data/manufacturers";
export const CORRECTION_EMAIL = "info@telju.de";
export const TELJU_SLUG = "telju-fitness";

const FIELD_KEYS = [
  "name",
  "legal_entity",
  "country_of_origin",
  "founded",
  "production_locations",
  "sales_model",
  "dach_office",
  "dach_service",
  "product_lines_selectorised",
  "product_lines_plate_loaded",
  "product_lines_cardio",
  "product_lines_free_weights",
  "max_stack_weight",
  "customisation",
  "frame_warranty",
  "lead_time",
  "planning_turnkey",
  "financing_leasing",
  "price_publication",
  "stark_bei",
  "weniger_geeignet_wenn",
  "best_fit_buyer",
] as const;

export type FieldKey = (typeof FIELD_KEYS)[number];

export type Field = {
  value: string | number | boolean | string[];
  source_url?: string | string[];
  checked: string;
  note?: string;
};

export type Maker = { slug: string; fields: Record<FieldKey, Field> };

export type Source = { url: string; checked: string };

function fail(file: string, msg: string): never {
  throw new Error(`data/manufacturers/${file}: ${msg}`);
}

function validate(file: string, raw: unknown): Maker {
  if (typeof raw !== "object" || raw === null) fail(file, "not an object");
  const m = raw as { slug?: unknown; fields?: Record<string, Field> };
  if (m.slug !== file.replace(/\.json$/, "")) fail(file, "slug does not match the file name");
  if (!m.fields) fail(file, "missing fields");
  for (const key of FIELD_KEYS) {
    const f = m.fields[key];
    if (!f) fail(file, `missing field ${key}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.checked ?? "")) fail(file, `${key}: bad checked date`);
    const empty = f.value === "" || (Array.isArray(f.value) && f.value.length === 0);
    if (f.value === undefined || empty) fail(file, `${key}: empty value`);
    if (f.value !== NA) {
      const urls = toList(f.source_url);
      if (urls.length === 0) fail(file, `${key}: value without source_url`);
      if (urls.some((u) => !u.startsWith("https://"))) fail(file, `${key}: source_url must be https`);
    }
  }
  return m as Maker;
}

function toList(v: string | string[] | undefined): string[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

let cache: Maker[] | undefined;

/** All makers: Telju first, the rest alphabetical by name (no ranking implied). */
export function loadMakers(): Maker[] {
  if (cache) return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json") && f !== "schema.json");
  const makers = files.map((f) => validate(f, JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"))));
  const collator = new Intl.Collator("de", { sensitivity: "base" });
  makers.sort((a, b) => {
    if (a.slug === TELJU_SLUG) return -1;
    if (b.slug === TELJU_SLUG) return 1;
    return collator.compare(text(a, "name"), text(b, "name"));
  });
  cache = makers;
  return makers;
}

export function isNA(f: Field): boolean {
  return f.value === NA;
}

/** Field value as one string; arrays are joined with "; ". */
export function text(m: Maker, key: FieldKey): string {
  const v = m.fields[key].value;
  return Array.isArray(v) ? v.join("; ") : String(v);
}

/** Field value as a list of items. */
export function items(m: Maker, key: FieldKey): string[] {
  const v = m.fields[key].value;
  return Array.isArray(v) ? v : [String(v)];
}

export function sources(m: Maker, key: FieldKey): string[] {
  return toList(m.fields[key].source_url);
}

/** Every distinct source of the given fields, with the latest check date. */
export function collectSources(m: Maker, keys: readonly FieldKey[] = FIELD_KEYS): Source[] {
  const seen = new Map<string, string>();
  for (const key of keys) {
    const f = m.fields[key];
    for (const url of toList(f.source_url)) {
      const prev = seen.get(url);
      if (!prev || f.checked > prev) seen.set(url, f.checked);
    }
  }
  return [...seen].map(([url, checked]) => ({ url, checked }));
}

/** Latest check date across all makers and fields. */
export function latestChecked(makers: Maker[]): string {
  let max = "";
  for (const m of makers) for (const key of FIELD_KEYS) if (m.fields[key].checked > max) max = m.fields[key].checked;
  return max;
}

/** Links to telju.de are followed; every other maker source is nofollow. */
export function isTeljuUrl(url: string): boolean {
  const host = new URL(url).hostname;
  return host === "telju.de" || host.endsWith(".telju.de");
}

export function relFor(url: string): string {
  return isTeljuUrl(url) ? "noopener" : "nofollow noopener";
}

/** "www.example.com/a/b" style label for a source link. */
export function sourceLabel(url: string): string {
  const u = new URL(url);
  const p = decodeURIComponent(u.pathname).replace(/\/$/, "");
  const label = `${u.hostname.replace(/^www\./, "")}${p}`;
  return label.length > 70 ? `${label.slice(0, 67)}…` : label;
}

export function correctionUrl(m: Maker): string {
  return `${REPO_DATA_URL}/${m.slug}.json`;
}

// ---------- One-line description ----------

/** Text before the first bracket or semicolon, e.g. "USA (Hauptsitz …)" → "USA". */
function head(s: string): string {
  return s.split(/\s*[(;]/)[0].trim();
}

export function description(m: Maker): string {
  const raw = head(text(m, "country_of_origin"));
  // German takes an article for a few country names ("aus den USA").
  const country = ({ USA: "den USA", Niederlande: "den Niederlanden", Schweiz: "der Schweiz" } as Record<string, string>)[raw] ?? raw;
  const year = text(m, "founded").match(/\b(1[89]\d\d|20\d\d)\b/)?.[1];
  return year
    ? `Hersteller aus ${country}, gegründet ${year}.`
    : `Hersteller aus ${country}; das Gründungsjahr nennt der Hersteller nicht.`;
}

// ---------- Overview table ----------

export type Verdict = "Ja" | "Nein" | "Teilweise" | "Nicht angegeben" | "Auf Anfrage";

/** A table cell: a fixed verdict, a short text taken from the field, or both. */
export type Cell = { verdict?: Verdict; short?: string; key: FieldKey };

export type Column = { key: FieldKey; label: string; derive: (m: Maker) => Cell };

const naCell = (key: FieldKey): Cell => ({ verdict: "Nicht angegeben", key });

/** Fallback: first clause of the field text, cut to a readable length. */
function shortText(key: FieldKey, s: string): Cell {
  const first = s.split(/[;.]\s/)[0];
  return { short: first.length > 60 ? `${first.slice(0, 57).replace(/\s+\S*$/, "")} …` : first, key };
}

function column(key: FieldKey, label: string, rule: (v: string) => Cell | null): Column {
  return {
    key,
    label,
    derive: (m) => {
      if (isNA(m.fields[key])) return naCell(key);
      const v = text(m, key);
      return rule(v) ?? shortText(key, v);
    },
  };
}

/** The value says outright that the fact is not published. */
const NOT_PUBLISHED = /^Keine? .*(veröffentlicht|angegeben)/;

export const COLUMNS: Column[] = [
  column("country_of_origin", "Herkunft", (v) => ({ short: head(v), key: "country_of_origin" })),
  column("product_lines_cardio", "Cardio", (v) =>
    /^Ja\b/.test(v) ? { verdict: "Ja", key: "product_lines_cardio" }
    : /^Nein\b/.test(v) ? { verdict: "Nein", key: "product_lines_cardio" }
    : null,
  ),
  column("product_lines_free_weights", "Freigewichte, Racks", (v) =>
    /^Ja\b/.test(v) ? { verdict: "Ja", key: "product_lines_free_weights" }
    : /^Nein\b/.test(v) ? { verdict: "Nein", key: "product_lines_free_weights" }
    : null,
  ),
  column("max_stack_weight", "Höchster Steckgewicht-Stapel", (v) => {
    // Headline value: the figure the text calls "Standard", else the first kg
    // figure. A larger figure is reported as optional only when the text itself
    // marks it as an option.
    const kg = [...v.matchAll(/(\d+(?:,\d+)?)\s?kg/g)].map((x) => Number(x[1].replace(",", ".")));
    if (kg.length === 0) return null;
    const std = v.match(/Standard (\d+)\s?kg|(\d+)\s?kg Standard/);
    const base = std ? Number(std[1] ?? std[2]) : kg[0];
    const larger = Math.max(...kg);
    const optional = larger > base && /optional|Plus-Gewichtsblock/.test(v);
    return { short: optional ? `${base} kg, optional ${larger} kg` : `${base} kg`, key: "max_stack_weight" };
  }),
  column("frame_warranty", "Rahmengarantie", (v) => {
    if (NOT_PUBLISHED.test(v))
      return /Servicevertrag/.test(v)
        ? { verdict: "Nicht angegeben", short: "Verlängerung per Servicevertrag", key: "frame_warranty" }
        : naCell("frame_warranty");
    const x = v.match(/\d+ Jahre|lebenslang|unbegrenzt/i)?.[0];
    return x ? { short: x[0].toUpperCase() + x.slice(1), key: "frame_warranty" } : null;
  }),
  column("lead_time", "Lieferzeit", (v) => {
    if (NOT_PUBLISHED.test(v)) return naCell("lead_time");
    const x = v.match(/\d+ (Arbeitstage|Werktage|Wochen|Tage|Monate)/)?.[0];
    if (!x) return null;
    return { short: /durchschnittlich/i.test(v) ? `Ø ${x}` : x, key: "lead_time" };
  }),
  column("customisation", "Farbe und Logo ohne Aufpreis", (v) => {
    if (/ohne Aufpreis/.test(v)) return { verdict: "Ja", key: "customisation" };
    const pct = v.match(/\d+\s?% Aufpreis/)?.[0];
    if (pct) return { verdict: "Nein", short: pct, key: "customisation" };
    if (/Aufpreis/.test(v) && /nicht angegeben|nennt \S+ nicht/.test(v)) return naCell("customisation");
    return null;
  }),
  column("financing_leasing", "Finanzierung oder Leasing beim Hersteller", (v) => {
    if (/^Ja, mit Einschränkung/.test(v)) return { verdict: "Teilweise", key: "financing_leasing" };
    if (/^Ja\b/.test(v)) return { verdict: "Ja", key: "financing_leasing" };
    if (/^Kein/.test(v)) return { verdict: "Nein", key: "financing_leasing" };
    // Mentioned on the maker's site, but without a concrete offer or terms.
    if (/Konditionen nicht angegeben|kein konkretes Angebot/.test(v)) return { verdict: "Teilweise", key: "financing_leasing" };
    return null;
  }),
  column("dach_office", "Standort in DACH", (v) => {
    if (/^Kein/.test(v)) return { verdict: "Nein", key: "dach_office" };
    // Every other current value names an office in Germany, Austria or Switzerland.
    if (/Deutschland|Österreich|Schweiz|\(DE\)|Berlin|Frankfurt|Wien|Unterschleißheim|Neu-Isenburg|Frechen/.test(v))
      return { verdict: "Ja", key: "dach_office" };
    return null;
  }),
  column("price_publication", "Preise", (v) => {
    const from = v.match(/Geräte ab ([\d.]+\s?€)/)?.[1];
    if (from) return { short: `ab ${from} je Gerät`, key: "price_publication" };
    if (/Listenpreise/.test(v)) return { verdict: "Teilweise", short: "US-Listenpreise", key: "price_publication" };
    if (/^Keine Preise/.test(v)) return { verdict: "Auf Anfrage", key: "price_publication" };
    return null;
  }),
];

/** Price line for a card: "auf Anfrage" when no figure is published, else the field text. */
export function priceLine(m: Maker): { text: string; onRequest: boolean } {
  const cell = COLUMNS.find((c) => c.key === "price_publication")!.derive(m);
  if (cell.verdict === "Auf Anfrage") return { text: "auf Anfrage", onRequest: true };
  return { text: text(m, "price_publication"), onRequest: false };
}
