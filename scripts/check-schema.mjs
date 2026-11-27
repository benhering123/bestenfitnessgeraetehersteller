#!/usr/bin/env node
// JSON-LD check for every page the link crawl reaches.
//
// For each <script type="application/ld+json"> block: the JSON must parse,
// every top-level node needs a schema.org @context, and each node type must
// carry the properties listed in RULES. Page-level expectations follow the
// site's schema plan: content pages carry Article/WebPage and BreadcrumbList,
// the author page a ProfilePage, the About page an Organization. Gaps in pages
// outside that plan are printed as warnings, not failures.
//
// Usage: node scripts/check-schema.mjs http://localhost:3000
// Exits 1 on any failure. verify.mjs imports checkSchema().

import { pathToFileURL } from 'node:url';
import { crawl, moneyPath, postPaths } from './crawl-links.mjs';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;
const ABS_URL = /^https:\/\/[^\s/]+\.[^\s]+$/;
const types = (n) => [].concat(n?.['@type'] ?? []);
const has = (v) => (typeof v === 'string' ? v.trim() !== '' : v !== undefined && v !== null);

function named(n, label, errs) {
  if (!n || typeof n !== 'object') return errs.push(`${label} missing`);
  if (!has(n.name)) errs.push(`${label}.name missing`);
}

function listItems(n, errs, needItem) {
  const items = n.itemListElement;
  if (!Array.isArray(items) || items.length === 0) return errs.push('itemListElement must be a non-empty array');
  items.forEach((it, i) => {
    if (!types(it).includes('ListItem')) errs.push(`itemListElement[${i}] is not a ListItem`);
    if (it.position !== i + 1) errs.push(`itemListElement[${i}].position is ${it.position}, expected ${i + 1}`);
    if (needItem(it, i)) errs.push(`itemListElement[${i}] needs item (absolute URL) and name`);
  });
  if (n.numberOfItems !== undefined && n.numberOfItems !== items.length) errs.push(`numberOfItems ${n.numberOfItems} != ${items.length} items`);
}

function article(n, errs) {
  if (!has(n.headline)) errs.push('headline missing');
  else if (n.headline.length > 110) errs.push(`headline is ${n.headline.length} chars (max 110)`);
  named(n.author, 'author', errs);
  if (n.author && !ABS_URL.test(n.author.url ?? '')) errs.push('author.url must be an absolute URL');
  named(n.publisher, 'publisher', errs);
  for (const k of ['datePublished', 'dateModified']) if (!ISO_DATE.test(n[k] ?? '')) errs.push(`${k} must be an ISO date`);
  if (n.datePublished && n.dateModified && n.dateModified < n.datePublished) errs.push('dateModified is before datePublished');
  if (!n.mainEntityOfPage) errs.push('mainEntityOfPage missing');
  if (!has(n.inLanguage)) errs.push('inLanguage missing');
}

const RULES = {
  Organization(n, errs) {
    named(n, 'Organization', errs);
    if (!ABS_URL.test(n.url ?? '')) errs.push('url must be an absolute URL');
  },
  Person(n, errs) {
    named(n, 'Person', errs);
    if (!ABS_URL.test(n.url ?? '')) errs.push('url must be an absolute URL');
  },
  ProfilePage(n, errs) {
    if (!types(n.mainEntity).includes('Person')) return errs.push('mainEntity must be a Person');
    RULES.Person(n.mainEntity, errs);
  },
  FAQPage(n, errs) {
    const qs = n.mainEntity;
    if (!Array.isArray(qs) || qs.length === 0) return errs.push('mainEntity must be a non-empty array of Question');
    qs.forEach((q, i) => {
      if (!types(q).includes('Question') || !has(q.name)) errs.push(`Question ${i + 1} needs @type Question and name`);
      if (!types(q.acceptedAnswer).includes('Answer') || !has(q.acceptedAnswer?.text)) errs.push(`Question ${i + 1} needs acceptedAnswer Answer with text`);
    });
  },
  BreadcrumbList(n, errs) {
    // Google allows the last crumb without "item"; every other crumb needs one.
    const last = (n.itemListElement?.length ?? 0) - 1;
    listItems(n, errs, (it, i) =>
      !has(it.name) || (i === last && it.item === undefined ? false : !ABS_URL.test(it.item ?? '')),
    );
  },
  ItemList(n, errs) {
    listItems(n, errs, (it) => !(has(it.url) || has(it.name) || (it.item && has(it.item.name))));
  },
  HowTo(n, errs) {
    if (!has(n.name)) errs.push('name missing');
    const steps = n.step;
    if (!Array.isArray(steps) || steps.length === 0) return errs.push('step must be a non-empty array of HowToStep');
    steps.forEach((s, i) => {
      if (!types(s).includes('HowToStep') || !(has(s.text) || has(s.name))) errs.push(`step ${i + 1} needs @type HowToStep and text or name`);
    });
  },
  Article: article,
  BlogPosting: article,
  NewsArticle: article,
  WebPage(n, errs) {
    if (!has(n.name) && !has(n.headline)) errs.push('name or headline missing');
    if (!ABS_URL.test(n.url ?? '')) errs.push('url must be an absolute URL');
    if (!has(n.inLanguage)) errs.push('inLanguage missing');
    for (const k of ['datePublished', 'dateModified']) if (n[k] !== undefined && !ISO_DATE.test(n[k])) errs.push(`${k} must be an ISO date`);
  },
};

/** Top-level nodes of one JSON-LD block (array, @graph or single node). */
function nodesOf(data) {
  if (Array.isArray(data)) return data.flatMap(nodesOf);
  if (data && Array.isArray(data['@graph'])) {
    return data['@graph'].map((n) => ({ '@context': data['@context'], ...n }));
  }
  return [data];
}

/** Checks one page's HTML. Returns { types:Set, errors:[] }. */
export function schemaOfPage(html) {
  const found = new Set();
  const errors = [];
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  blocks.forEach((b, bi) => {
    let data;
    try {
      data = JSON.parse(b[1]);
    } catch (e) {
      errors.push(`block ${bi + 1}: JSON does not parse (${e.message})`);
      return;
    }
    for (const node of nodesOf(data)) {
      const ctx = JSON.stringify(node?.['@context'] ?? '');
      const label = `block ${bi + 1} ${types(node).join('/') || '(no @type)'}`;
      if (!/schema\.org/.test(ctx)) errors.push(`${label}: @context must be schema.org`);
      if (types(node).length === 0) errors.push(`${label}: @type missing`);
      for (const t of types(node)) {
        found.add(t);
        const errs = [];
        if (RULES[t]) RULES[t](node, errs);
        else errs.push(`no rule for @type ${t}`);
        for (const e of errs) errors.push(`${label}: ${e}`);
      }
    }
  });
  return { types: found, errors, blocks: blocks.length };
}

/** Page-level expectations for one path: [[acceptable types], severity]. */
function expectations(path, contentPaths) {
  const out = [];
  if (contentPaths.has(path)) out.push([['BreadcrumbList'], 'fail'], [['Article', 'BlogPosting', 'WebPage'], 'fail']);
  if (path === '/autor/ben-heringhaus') out.push([['ProfilePage'], 'fail'], [['BreadcrumbList'], 'fail']);
  if (path === '/ueber-uns') out.push([['Organization'], 'fail'], [['BreadcrumbList'], 'fail']);
  if (path === '/') out.push([['Organization'], 'warn']);
  else if (!contentPaths.has(path) && !['/autor/ben-heringhaus', '/ueber-uns'].includes(path)) out.push([['BreadcrumbList'], 'warn']);
  return out;
}

/** Runs the check over crawled pages. Returns { ok, summary, problems, warnings }. */
export function checkSchema(pages) {
  const contentPaths = new Set([...postPaths(), moneyPath()]);
  const problems = [];
  const warnings = [];
  let blocks = 0;
  const allTypes = new Set();
  for (const [path, p] of pages) {
    if (p.status !== 200 || !p.html) continue;
    const { types: found, errors, blocks: n } = schemaOfPage(p.html);
    blocks += n;
    found.forEach((t) => allTypes.add(t));
    for (const e of errors) problems.push(`${path}: ${e}`);
    for (const [need, severity] of expectations(path, contentPaths)) {
      if (need.some((t) => found.has(t))) continue;
      (severity === 'fail' ? problems : warnings).push(`${path}: no ${need.join(' or ')} node`);
    }
  }
  return {
    ok: problems.length === 0,
    summary: `${blocks} JSON-LD blocks on ${[...pages.values()].filter((p) => p.html).length} pages, types: ${[...allTypes].sort().join(', ')}`,
    problems,
    warnings,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2];
  if (!base) {
    console.error('Usage: node scripts/check-schema.mjs <base-url>');
    process.exit(2);
  }
  const { ok, summary, problems, warnings } = checkSchema(await crawl(base));
  console.log(`${ok ? 'PASS' : 'FAIL'} schema: ${summary}`);
  for (const p of problems) console.log(`  ${p}`);
  for (const w of warnings) console.log(`  warn: ${w}`);
  process.exit(ok ? 0 : 1);
}
