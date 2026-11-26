import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { contentPages, siteRoutes } from "@/mdx-components";
import { SITE_URL } from "@/lib/schema";

// Every static route plus every content/pages slug. Content pages take their
// date from the MDX exports (dateModified, else CHECKED, else datePublished);
// static routes take the last commit that touched their page file, falling
// back to the file's modification time when git history is not available.

const ROOT = process.cwd();

function exportedDate(src: string): string | undefined {
  for (const name of ["dateModified", "CHECKED", "datePublished"]) {
    const m = src.match(new RegExp(`^export const ${name}\\s*=\\s*["'](\\d{4}-\\d{2}-\\d{2})["']`, "m"));
    if (m) return m[1];
  }
  return undefined;
}

function fileDate(file: string): Date {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (iso) return new Date(iso);
  } catch {
    // No git in this environment; use the file time below.
  }
  return fs.statSync(file).mtime;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Map(contentPages().map((p) => [`/${p.slug}`, p.file]));
  return siteRoutes().map((route) => {
    const mdx = pages.get(route);
    let lastModified: Date;
    if (mdx) {
      const file = path.join(ROOT, "content", "pages", mdx);
      const iso = exportedDate(fs.readFileSync(file, "utf8"));
      lastModified = iso ? new Date(`${iso}T00:00:00Z`) : fileDate(file);
    } else {
      lastModified = fileDate(path.join(ROOT, "app", route === "/" ? "" : route.slice(1), "page.tsx"));
    }
    return { url: `${SITE_URL}${route === "/" ? "" : route}`, lastModified };
  });
}
