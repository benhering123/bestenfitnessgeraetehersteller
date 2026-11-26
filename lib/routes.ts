// Route inventory of this build: static app routes, content/pages slugs and
// published posts. Used by the link guard (components/SmartLink.tsx) and the
// sitemap. All routes are prerendered, so these reads run at build time only.
// The turbopackIgnore hints stop the bundler from tracing the whole project.

import fs from "node:fs";
import path from "node:path";
import { publishedPosts, showDrafts } from "@/lib/posts";

const ROOT = process.cwd();
export const MONEY_FILE = "money.mdx";

/** Static app routes: every folder under app/ with a page file and no dynamic segment. */
function appRoutes(dir = path.join(ROOT, "app"), segments: string[] = []): string[] {
  const out: string[] = [];
  const entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true });
  if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name))) {
    out.push("/" + segments.join("/"));
  }
  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith("_") || e.name.startsWith("[")) continue;
    // Route groups "(name)" do not add a URL segment.
    const next = /^\(.*\)$/.test(e.name) ? segments : [...segments, e.name];
    out.push(...appRoutes(path.join(/*turbopackIgnore: true*/ dir, e.name), next));
  }
  return out;
}

export type ContentPage = { file: string; slug: string; title?: string; crumb?: string };

/** Slugs exported by content/pages/*.mdx (the file name need not equal the slug). */
export function contentPages(): ContentPage[] {
  const dir = path.join(ROOT, "content", "pages");
  return fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((f) => f.endsWith(".mdx"))
    .flatMap((file) => {
      const src = fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, file), "utf8");
      const get = (name: string) => src.match(new RegExp(`^export const ${name}\\s*=\\s*["'](.+?)["']`, "m"))?.[1];
      const slug = get("slug");
      return slug ? [{ file, slug, title: get("title"), crumb: get("crumb") }] : [];
    });
}

/** The hub page (content/pages/money.mdx). */
export function moneyPage(): ContentPage | undefined {
  return contentPages().find((p) => p.file === MONEY_FILE);
}

/** Every route this build serves as a page. Drafts count only when includeDrafts is true. */
export function siteRoutes(includeDrafts = showDrafts()): string[] {
  return [
    ...new Set([
      ...appRoutes(),
      ...contentPages().map((p) => `/${p.slug}`),
      ...publishedPosts(includeDrafts).map((p) => `/${p.slug}`),
    ]),
  ].sort();
}

let routeSet: Set<string> | undefined;

/** True when an internal href points at a page this build serves. */
export function isPublishedRoute(href: string): boolean {
  routeSet ??= new Set(siteRoutes());
  const clean = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return routeSet.has(clean);
}
