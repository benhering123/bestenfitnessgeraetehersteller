import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/posts";
import { contentPages, siteRoutes } from "@/lib/routes";
import { SITE_URL } from "@/lib/schema";

// Every static route, every content/pages slug and every published post. Drafts
// never enter the sitemap, even in a SHOW_DRAFTS=1 preview.
//
// lastModified comes from the same explicit per-page value that the page shows
// in its byline and puts in its JSON-LD, so the three always agree:
//   - posts and content pages: `export const dateModified = "YYYY-MM-DD"` in the MDX
//   - static app routes: `const dateModified = "YYYY-MM-DD"` in the route's page.tsx
// Git history and build time are deliberately not used: Vercel clones shallowly,
// and the build time would change on every deploy. A page without the value
// fails the build instead of getting a made-up date.

const ROOT = process.cwd();

function declaredDate(file: string): string {
  const src = fs.readFileSync(/*turbopackIgnore: true*/ file, "utf8");
  const m = src.match(/^(?:export\s+)?const dateModified\s*=\s*["'](\d{4}-\d{2}-\d{2})["']/m);
  if (!m) throw new Error(`${path.relative(ROOT, file)}: needs a dateModified constant (YYYY-MM-DD)`);
  return m[1];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const mdxFiles = new Map<string, string>([
    ...contentPages().map((p) => [`/${p.slug}`, path.join("content", "pages", p.file)] as [string, string]),
    ...publishedPosts(false).map((p) => [`/${p.slug}`, path.join("content", "posts", p.file)] as [string, string]),
  ]);
  return siteRoutes(false).map((route) => {
    const file = mdxFiles.get(route) ?? path.join("app", route === "/" ? "" : route.slice(1), "page.tsx");
    const iso = declaredDate(path.join(/*turbopackIgnore: true*/ ROOT, file));
    return { url: `${SITE_URL}${route === "/" ? "" : route}`, lastModified: iso };
  });
}
