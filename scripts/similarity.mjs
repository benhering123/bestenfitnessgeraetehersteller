#!/usr/bin/env node
// Copy-similarity check against the telju.de blog.
//
// The site must not reuse telju.de blog copy. This script fetches the blog
// index at https://www.telju.de/blog and every post it links, splits each into
// paragraphs (<p> and <li> inside <main>, or <article> as a fallback), and
// builds a set of 8-word shingles from all of them.
//
// Each paragraph of this site (same extraction, every crawled page) is scored
// by containment: the share of its shingles that also occur anywhere in the
// blog. A paragraph above THRESHOLD fails. Containment is stricter than
// pairwise Jaccard, because a paragraph stitched together from two posts still
// scores high. Paragraphs shorter than SHINGLE words have no shingle and are
// skipped; they are too short to be a copied passage.
//
// Fetched pages are cached for CACHE_DAYS in VERIFY_CACHE_DIR, or in a folder
// under the OS temp directory. Nothing is written to the repo.
//
// Usage: node scripts/similarity.mjs http://localhost:3000
// Exits 1 when a paragraph is above the threshold or the blog cannot be read.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { crawl, decodeEntities, mainHtml } from './crawl-links.mjs';

export const SHINGLE = 8;
export const THRESHOLD = 0.2;
const BLOG = 'https://www.telju.de/blog';
const CACHE_DAYS = 7;
const CACHE = process.env.VERIFY_CACHE_DIR ?? join(tmpdir(), 'verify-similarity-cache');

async function cachedGet(url) {
  mkdirSync(CACHE, { recursive: true });
  const file = join(CACHE, createHash('sha1').update(url).digest('hex') + '.html');
  if (existsSync(file) && Date.now() - statSync(file).mtimeMs < CACHE_DAYS * 864e5) return readFileSync(file, 'utf8');
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; copy-similarity-check)' } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const html = await res.text();
  writeFileSync(file, html);
  return html;
}

const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function shingles(ws) {
  const out = new Set();
  for (let i = 0; i + SHINGLE <= ws.length; i++) out.add(ws.slice(i, i + SHINGLE).join(' '));
  return out;
}

/** Visible text of each <p> and <li> in the page's main content. */
export function paragraphs(html) {
  let body = mainHtml(html);
  if (!body) body = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] ?? '';
  body = body.replace(/<(script|style|nav)\b[\s\S]*?<\/\1>/gi, '');
  return [...body.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => decodeEntities(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim())
    .filter((t) => words(t).length >= SHINGLE);
}

/** Shingle index of the telju.de blog: shingle -> first post URL that has it. */
async function blogIndex() {
  const index = await cachedGet(BLOG);
  const posts = [
    ...new Set([...index.matchAll(/href="(\/blog\/[a-z0-9-]+)\/?"/gi)].map((m) => new URL(m[1], BLOG).href)),
  ];
  if (posts.length === 0) throw new Error('blog index lists no posts');
  const map = new Map();
  const add = (url, html) => {
    for (const p of paragraphs(html)) for (const s of shingles(words(p))) if (!map.has(s)) map.set(s, url);
  };
  add(BLOG, index);
  for (let i = 0; i < posts.length; i += 4) {
    const batch = posts.slice(i, i + 4);
    const htmls = await Promise.all(batch.map(cachedGet));
    batch.forEach((u, j) => add(u, htmls[j]));
  }
  return { map, posts: posts.length };
}

/** Scores every paragraph of the crawled pages. Returns { ok, summary, problems, top }. */
export async function checkSimilarity(pages) {
  let blog;
  try {
    blog = await blogIndex();
  } catch (e) {
    return { ok: false, summary: `telju.de blog could not be read: ${e.message}`, problems: [], top: [] };
  }
  const scored = [];
  for (const [path, p] of pages) {
    if (!p.html) continue;
    for (const text of paragraphs(p.html)) {
      const own = shingles(words(text));
      const hits = [...own].filter((s) => blog.map.has(s));
      const score = hits.length / own.size;
      scored.push({ path, text, score, source: hits.length ? blog.map.get(hits[0]) : null });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  const over = scored.filter((s) => s.score > THRESHOLD);
  const fmt = (s) => `${s.score.toFixed(2)} ${s.path} ~ ${s.source ?? '-'}: "${s.text.slice(0, 90)}…"`;
  const max = scored[0]?.score ?? 0;
  return {
    ok: over.length === 0,
    summary:
      `${scored.length} site paragraphs vs ${blog.posts} telju.de/blog posts (${blog.map.size} shingles), ` +
      `${SHINGLE}-word shingles, containment threshold ${THRESHOLD}, max ${max.toFixed(2)}`,
    problems: over.map(fmt),
    top: scored.slice(0, 3).filter((s) => s.score > 0).map(fmt),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2];
  if (!base) {
    console.error('Usage: node scripts/similarity.mjs <base-url>');
    process.exit(2);
  }
  const { ok, summary, problems, top } = await checkSimilarity(await crawl(base));
  console.log(`${ok ? 'PASS' : 'FAIL'} similarity: ${summary}`);
  for (const p of problems) console.log(`  over: ${p}`);
  if (ok) for (const t of top) console.log(`  top: ${t}`);
  process.exit(ok ? 0 : 1);
}
