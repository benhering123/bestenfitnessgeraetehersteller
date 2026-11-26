#!/usr/bin/env node
// Internal link crawl of a running build of this site.
//
// Starts at "/" and follows every same-origin <a href>. Reports:
//   broken   any internal link target that does not answer 200 (redirects count as broken)
//   orphans  built pages (prerender manifest + sitemap.xml) the crawl never reached
//   depth    pages more than MAX_DEPTH clicks from the home page
//   posts    every published post (content/posts/*.mdx without `draft = true`)
//            needs at least MIN_POST_LINKS in-body internal links in and out. "In-body" means
//            inside <main>, outside any <nav> (breadcrumbs, menus).
//
// Usage: node scripts/crawl-links.mjs http://localhost:3000
// Exits 1 on any problem. verify.mjs imports crawl() and checkLinks().

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const MAX_DEPTH = 2;
export const MIN_POST_LINKS = 3;
const MONEY_FILE = 'money.mdx';
const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** The <main> element's inner HTML, or "" when the page has none. */
export function mainHtml(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : '';
}

function hrefs(html) {
  return [...html.matchAll(/<a\b[^>]*?\shref\s*=\s*("([^"]*)"|'([^']*)')/gi)].map((m) => decodeEntities(m[2] ?? m[3]));
}

/** Same-origin path for an href found on pageUrl, or null for external, mailto, tel, etc. */
function internalPath(href, pageUrl) {
  if (/^(mailto|tel|javascript|data):/i.test(href)) return null;
  let u;
  try {
    u = new URL(href, pageUrl);
  } catch {
    return null;
  }
  if (u.origin !== new URL(pageUrl).origin) return null;
  const p = u.pathname.replace(/\/+$/, '') || '/';
  return p;
}

/**
 * Breadth-first crawl from "/". Returns a Map path -> { status, depth, html, links, bodyLinks }.
 * links and bodyLinks are Sets of internal paths.
 */
export async function crawl(base) {
  const pages = new Map();
  const queue = [['/', 0]];
  const seen = new Set(['/']);
  while (queue.length) {
    const batch = queue.splice(0, 6);
    await Promise.all(
      batch.map(async ([path, depth]) => {
        const url = new URL(path, base).href;
        let status = 0;
        let html = '';
        try {
          const res = await fetch(url, { redirect: 'manual' });
          status = res.status;
          if (status === 200 && (res.headers.get('content-type') ?? '').includes('text/html')) html = await res.text();
          else await res.arrayBuffer();
        } catch (e) {
          status = `fetch error: ${e.message}`;
        }
        const links = new Set(hrefs(html).map((h) => internalPath(h, url)).filter(Boolean));
        const body = mainHtml(html).replace(/<nav\b[\s\S]*?<\/nav>/gi, '');
        const bodyLinks = new Set(hrefs(body).map((h) => internalPath(h, url)).filter((p) => p && p !== path));
        pages.set(path, { status, depth, html, links, bodyLinks });
        for (const l of links) {
          if (!seen.has(l)) {
            seen.add(l);
            queue.push([l, depth + 1]);
          }
        }
      }),
    );
  }
  return pages;
}

/** Page paths the build produced: prerendered HTML routes plus sitemap.xml entries. */
export async function builtPages(base) {
  const out = new Set();
  const manifest = join(repo, '.next', 'prerender-manifest.json');
  if (existsSync(manifest)) {
    for (const route of Object.keys(JSON.parse(readFileSync(manifest, 'utf8')).routes)) {
      if (route.startsWith('/_') || /\.[a-z0-9]+$/i.test(route)) continue;
      out.add(route);
    }
  }
  try {
    const xml = await (await fetch(new URL('/sitemap.xml', base))).text();
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.add(new URL(m[1]).pathname.replace(/\/+$/, '') || '/');
  } catch {
    // The manifest alone still lists the pages.
  }
  return out;
}

/** content/<sub>/*.mdx as [{ file, path, draft }], path taken from the exported slug. */
function mdxFiles(sub) {
  const dir = join(repo, 'content', sub);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .flatMap((file) => {
      const src = readFileSync(join(dir, file), 'utf8');
      const m = src.match(/^export const slug\s*=\s*["']([^"']+)["']/m);
      return m ? [{ file, path: `/${m[1]}`, draft: /^export const draft\s*=\s*true\b/m.test(src) }] : [];
    });
}

/** Posts are the published files in content/posts; drafts are not built and not checked. */
export const postPaths = () => mdxFiles('posts').filter((p) => !p.draft).map((p) => p.path);
export const moneyPath = () => mdxFiles('pages').find((p) => p.file === MONEY_FILE)?.path;

/** Runs every link rule. Returns { ok, lines } with one summary line first. */
export async function checkLinks(base, pages) {
  const problems = [];
  for (const [path, p] of pages) {
    if (p.status !== 200) {
      const from = [...pages].filter(([, q]) => q.links.has(path)).map(([f]) => f);
      problems.push(`broken: ${path} -> ${p.status} (linked from ${from.join(', ')})`);
    }
  }
  const broken = problems.length;

  const built = await builtPages(base);
  const orphans = [...built].filter((p) => !pages.has(p));
  for (const o of orphans) problems.push(`orphan: ${o} is built but not reachable from /`);

  const deep = [...pages].filter(([, p]) => p.status === 200 && p.depth > MAX_DEPTH);
  for (const [path, p] of deep) problems.push(`depth: ${path} is ${p.depth} clicks from / (max ${MAX_DEPTH})`);

  const posts = postPaths();
  for (const post of posts) {
    const page = pages.get(post);
    if (!page) continue; // already reported as an orphan
    const inbound = [...pages].filter(([src, q]) => src !== post && q.bodyLinks.has(post)).length;
    const outbound = page.bodyLinks.size;
    if (inbound < MIN_POST_LINKS) problems.push(`post ${post}: ${inbound} in-body links in (min ${MIN_POST_LINKS})`);
    if (outbound < MIN_POST_LINKS) problems.push(`post ${post}: ${outbound} in-body links out (min ${MIN_POST_LINKS})`);
  }

  const ok = problems.length === 0;
  const summary =
    `pages: ${pages.size}, broken: ${broken}, orphans: ${orphans.length}, ` +
    `max depth: ${Math.max(...[...pages.values()].map((p) => p.depth))}, posts: ${posts.length}`;
  return { ok, summary, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2];
  if (!base) {
    console.error('Usage: node scripts/crawl-links.mjs <base-url>');
    process.exit(2);
  }
  const pages = await crawl(base);
  const { ok, summary, problems } = await checkLinks(base, pages);
  console.log(`${ok ? 'PASS' : 'FAIL'} links: ${summary}`);
  for (const p of problems) console.log(`  ${p}`);
  process.exit(ok ? 0 : 1);
}
