import fs from "node:fs";
import path from "node:path";
import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

// Internal-link guard for MDX copy.
//
// The copy links to posts that may not be written yet. A markdown link whose
// internal target is not a route of this build renders as plain text (same
// words, no <a>), so the site never ships a broken internal link. Once the
// target post lands in content/pages, the next build turns the text back into
// a link without any edit to the copy. External links, anchors and mailto
// links pass through untouched.

// All routes are prerendered, so these reads run at build time only. The
// turbopackIgnore hints stop the bundler from tracing the whole project.
const ROOT = process.cwd();

/** Static app routes: every folder under app/ with a page.tsx and no dynamic segment. */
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

/** Slugs exported by content/pages/*.mdx (the file name need not equal the slug). */
export function contentPages(): { file: string; slug: string }[] {
  const dir = path.join(ROOT, "content", "pages");
  return fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((f) => f.endsWith(".mdx"))
    .flatMap((file) => {
      const src = fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, file), "utf8");
      const m = src.match(/^export const slug\s*=\s*["']([^"']+)["']/m);
      return m ? [{ file, slug: m[1] }] : [];
    });
}

/** Every route this build will serve as a page. */
export function siteRoutes(): string[] {
  return [...new Set([...appRoutes(), ...contentPages().map((p) => `/${p.slug}`)])].sort();
}

let routeSet: Set<string> | undefined;

function isLiveRoute(href: string): boolean {
  routeSet ??= new Set(siteRoutes());
  const clean = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return routeSet.has(clean);
}

function GuardedLink(props: ComponentPropsWithoutRef<"a">) {
  const { href, children, ...rest } = props;
  if (typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && !isLiveRoute(href)) {
    return <span>{children}</span>;
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: GuardedLink, ...components };
}
