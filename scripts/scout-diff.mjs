#!/usr/bin/env node
// Compares freshly observed maker values with the fact files in data/manufacturers.
//
// Input: a JSON file shaped { "<slug>": { "<field>": { "value": ..., "source_url": "https://..." | [...] } } }
// written by the monthly scout after it re-reads each maker's source pages. A field the scout could
// not read is left out of the input, so it is neither compared nor counted.
//
// Output on stdout:
//   - "no drift, <n> pages checked" when every observed value equals the stored value, or
//   - a markdown table (Hersteller | Feld | Bisher | Neu | Quelle) plus a summary line.
// <n> is the number of distinct source URLs in the input.
//
// --apply writes each changed value into its file and sets that field's "checked" to today's date
// (Europe/Amsterdam). Unchanged fields are not touched. Use it only on the scout PR branch.
//
// Usage: node scripts/scout-diff.mjs <observed.json> [--apply] [--data <dir>]
// Exit codes: 0 on success (drift or no drift), 2 on malformed input or a missing maker file or field.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function die(msg) {
  console.error(`scout-diff: ${msg}`);
  process.exit(2);
}

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const dataIdx = args.indexOf('--data');
if (dataIdx !== -1 && !args[dataIdx + 1]) die('--data needs a directory');
const dataDir = resolve(dataIdx !== -1 ? args[dataIdx + 1] : join(repo, 'data/manufacturers'));
const inputPath = args.find((a, i) => !a.startsWith('--') && (dataIdx === -1 || i !== dataIdx + 1));
if (!inputPath) die('usage: node scripts/scout-diff.mjs <observed.json> [--apply] [--data <dir>]');

let observed;
try {
  observed = JSON.parse(readFileSync(inputPath, 'utf8'));
} catch (e) {
  die(`cannot read ${inputPath} as JSON (${e.message})`);
}

const isObject = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const isUrl = (u) => typeof u === 'string' && u.startsWith('https://');
const hasValue = (v) =>
  (typeof v === 'string' && v.trim() !== '') ||
  typeof v === 'number' ||
  (Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string' && x.trim() !== ''));
const urlList = (u) => (Array.isArray(u) ? u : [u]);

// Whitespace and number-vs-string differences are not drift.
const norm = (v) =>
  Array.isArray(v) ? v.map(norm) : String(v).replace(/\s+/g, ' ').trim();
const same = (a, b) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));

if (!isObject(observed)) die('top level must be an object keyed by maker slug');

const files = new Map(); // slug -> { path, data }
const changes = [];
const pages = new Set();

for (const [slug, fields] of Object.entries(observed)) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) die(`"${slug}" is not a valid slug`);
  const path = join(dataDir, `${slug}.json`);
  if (!existsSync(path)) die(`no maker file for "${slug}" at ${path}`);
  if (!isObject(fields)) die(`${slug}: must be an object keyed by field name`);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  files.set(slug, { path, data });

  for (const [key, obs] of Object.entries(fields)) {
    const stored = data.fields?.[key];
    if (!stored) die(`${slug}: unknown field "${key}"`);
    if (!isObject(obs)) die(`${slug}.${key}: must be an object with value and source_url`);
    if (!hasValue(obs.value)) die(`${slug}.${key}: value is empty or missing`);
    const urls = urlList(obs.source_url);
    if (urls.length === 0 || !urls.every(isUrl)) die(`${slug}.${key}: source_url must be one or more https:// URLs`);
    urls.forEach((u) => pages.add(u));
    if (!same(stored.value, obs.value)) changes.push({ slug, key, stored, obs, urls });
  }
}

if (changes.length === 0) {
  console.log(`no drift, ${pages.size} pages checked`);
  process.exit(0);
}

const show = (v) => (Array.isArray(v) ? v.join('; ') : String(v));
const cell = (s) => s.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
const makerName = (slug) => show(files.get(slug).data.fields?.name?.value ?? slug);

console.log('| Hersteller | Feld | Bisher | Neu | Quelle |');
console.log('|---|---|---|---|---|');
for (const c of changes) {
  console.log(
    `| ${cell(makerName(c.slug))} | ${c.key} | ${cell(show(c.stored.value))} | ${cell(show(c.obs.value))} | ${c.urls.join(' ')} |`,
  );
}
const makers = new Set(changes.map((c) => c.slug)).size;
console.log('');
console.log(`drift: ${changes.length} changed values in ${makers} makers, ${pages.size} pages checked`);

if (apply) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(new Date());
  for (const c of changes) {
    c.stored.value = c.obs.value;
    c.stored.checked = today;
    // Keep every stored source; add a URL only if the scout read the value from a page not yet listed.
    const merged = [...new Set([...urlList(c.stored.source_url ?? []), ...c.urls])];
    c.stored.source_url = merged.length === 1 ? merged[0] : merged;
  }
  for (const slug of new Set(changes.map((c) => c.slug))) {
    const { path, data } = files.get(slug);
    writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
  }
  console.log(`applied: ${changes.length} values written, checked = ${today}`);
}
