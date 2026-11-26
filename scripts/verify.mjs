#!/usr/bin/env node
// One-command release check for this site: `npm run verify`.
//
// Steps, in order:
//   1. build       npm run build (output goes to a log file; its tail is shown on failure)
//   2. links       next start on a free port, then the crawl in crawl-links.mjs
//   3. data        scripts/check-data.mjs over data/manufacturers
//   4. schema      check-schema.mjs over every crawled page's JSON-LD
//   5. similarity  similarity.mjs against the telju.de blog
//   6. lighthouse  Lighthouse 12, mobile, on the money page: performance,
//                  accessibility and SEO must each be at least 90. Lighthouse
//                  runs through npx with headless Chrome; it is a tool call,
//                  not a dependency of this repo. Performance is the median of
//                  LH_RUNS runs, the way Lighthouse recommends for its variance.
//
// Prints one PASS or FAIL line per check, exits 1 when any check fails, and
// always stops the server it started.
//
// Flags: --skip-build reuses the existing .next build (for quick reruns).

import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { checkLinks, crawl, moneyPath } from './crawl-links.mjs';
import { checkSchema } from './check-schema.mjs';
import { checkSimilarity } from './similarity.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MIN_SCORE = 90;
const LH_RUNS = 3;
const work = mkdtempSync(join(tmpdir(), 'verify-'));
const results = [];

function report(name, ok, summary, details = []) {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${summary}`);
  for (const d of details) console.log(`  ${d}`);
}

function freePort() {
  return new Promise((res, rej) => {
    const srv = createServer().listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => res(port));
    });
    srv.on('error', rej);
  });
}

async function waitFor(url, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return true;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

function median(xs) {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function lighthouse(url) {
  const runs = [];
  for (let i = 0; i < LH_RUNS; i++) {
    const out = join(work, `lighthouse-${i}.json`);
    const r = spawnSync(
      'npx',
      [
        '-y',
        'lighthouse@12',
        url,
        '--only-categories=performance,accessibility,seo',
        '--output=json',
        `--output-path=${out}`,
        '--quiet',
        '--chrome-flags=--headless=new',
      ],
      { cwd: work, encoding: 'utf8' },
    );
    if (r.status !== 0) return { error: (r.stderr || r.stdout || 'no output').trim().split('\n').slice(-3).join(' | ') };
    const lhr = JSON.parse(readFileSync(out, 'utf8'));
    if (lhr.runtimeError) return { error: `${lhr.runtimeError.code}: ${lhr.runtimeError.message}` };
    runs.push(Object.fromEntries(Object.entries(lhr.categories).map(([k, c]) => [k, Math.round(c.score * 100)])));
  }
  return {
    performance: median(runs.map((r) => r.performance)),
    accessibility: Math.min(...runs.map((r) => r.accessibility)),
    seo: Math.min(...runs.map((r) => r.seo)),
    runs: runs.map((r) => r.performance),
  };
}

// 1. build
const skipBuild = process.argv.includes('--skip-build');
let built = true;
if (skipBuild) {
  console.log('SKIP build: --skip-build, using the existing .next output');
} else {
  const log = join(work, 'build.log');
  const r = spawnSync('npm', ['run', 'build'], { cwd: repo, encoding: 'utf8' });
  writeFileSync(log, `${r.stdout}\n${r.stderr}`);
  built = r.status === 0;
  const tail = `${r.stdout}\n${r.stderr}`.trim().split('\n').slice(-15);
  report('build', built, built ? 'next build succeeded' : `next build exited ${r.status} (log: ${log})`, built ? [] : tail);
}

// 3. data (independent of the server; printed in step order below)
const data = spawnSync(process.execPath, [join(repo, 'scripts', 'check-data.mjs')], { cwd: repo, encoding: 'utf8' });
const dataLines = `${data.stdout}${data.stderr}`.trim().split('\n').filter(Boolean);

let server;
const stopServer = () => {
  if (server && server.exitCode === null) {
    try {
      process.kill(-server.pid, 'SIGTERM');
    } catch {
      server.kill('SIGTERM');
    }
  }
};
process.on('exit', stopServer);
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(130));

try {
  let base;
  if (built) {
    const port = await freePort();
    base = `http://127.0.0.1:${port}`;
    server = spawn(process.execPath, [join(repo, 'node_modules', 'next', 'dist', 'bin', 'next'), 'start', '-p', String(port)], {
      cwd: repo,
      detached: true,
      stdio: 'ignore',
    });
    if (!(await waitFor(`${base}/`, 30000))) base = undefined;
  }

  // 2. links
  let pages;
  if (base) {
    pages = await crawl(base);
    const r = await checkLinks(base, pages);
    report('links', r.ok, r.summary, r.problems);
  } else {
    report('links', false, built ? 'next start did not answer within 30 s' : 'skipped, build failed');
  }

  // 3. data
  report('data', data.status === 0, dataLines[0] ?? `check-data exited ${data.status}`, dataLines.slice(1));

  // 4. schema
  if (pages) {
    const r = checkSchema(pages);
    report('schema', r.ok, r.summary, [...r.problems, ...r.warnings.map((w) => `warn: ${w}`)]);
  } else report('schema', false, 'skipped, no running build');

  // 5. similarity
  if (pages) {
    const r = await checkSimilarity(pages);
    report('similarity', r.ok, r.summary, r.ok ? r.top.map((t) => `top: ${t}`) : r.problems);
  } else report('similarity', false, 'skipped, no running build');

  // 6. lighthouse
  const money = moneyPath();
  if (base && money) {
    const html = await (await fetch(`${base}${money}`)).text();
    const size = `HTML ${Math.round(Buffer.byteLength(html) / 1024)} KB, ${Math.round(gzipSync(html).length / 1024)} KB gzip`;
    const r = lighthouse(`${base}${money}`);
    if (r.error) report('lighthouse', false, `Lighthouse could not run: ${r.error}`);
    else {
      const ok = r.performance >= MIN_SCORE && r.accessibility >= MIN_SCORE && r.seo >= MIN_SCORE;
      report(
        'lighthouse',
        ok,
        `mobile ${money}: performance ${r.performance} (median of ${r.runs.join('/')}), accessibility ${r.accessibility}, SEO ${r.seo}, min ${MIN_SCORE}; ${size}`,
      );
    }
  } else report('lighthouse', false, money ? 'skipped, no running build' : 'no money page (content/pages/money.mdx) found');
} finally {
  stopServer();
}

const failed = results.filter((r) => !r.ok).map((r) => r.name);
console.log(failed.length ? `\nverify FAILED: ${failed.join(', ')}` : `\nverify passed: ${results.length} checks`);
process.exitCode = failed.length ? 1 : 0;
