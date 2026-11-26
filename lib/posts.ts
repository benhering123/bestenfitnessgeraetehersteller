// Post loader for content/posts/*.mdx.
//
// Each post exports its metadata as plain constants (slug, title, h1,
// description, crumb, datePublished, dateModified, draft, related). This file
// reads those exports from the MDX source with regular expressions, so route
// lists, the sitemap and the link guard can know every post without compiling
// MDX. The route in app/[slug]/page.tsx imports the compiled module for the body.
//
// A post with `export const draft = true` is unpublished: it is left out of the
// build, the sitemap, the related-posts block and the link guard. Setting
// SHOW_DRAFTS=1 (local preview only) treats drafts as published.

import fs from "node:fs";
import path from "node:path";

export type PostMeta = {
  file: string;
  slug: string;
  title: string;
  h1: string;
  description?: string;
  crumb?: string;
  datePublished?: string;
  dateModified?: string;
  draft: boolean;
  /** Paths of related posts, copied from the link map. */
  related: string[];
};

const DIR = path.join(process.cwd(), "content", "posts");

/** True when drafts should render (local preview with SHOW_DRAFTS=1). */
export function showDrafts(): boolean {
  return process.env.SHOW_DRAFTS === "1";
}

function str(src: string, name: string): string | undefined {
  return src.match(new RegExp(`^export const ${name}\\s*=\\s*["'](.+?)["'];?\\s*$`, "m"))?.[1];
}

function parse(file: string, src: string): PostMeta {
  const slug = str(src, "slug");
  const title = str(src, "title");
  if (!slug || !title) throw new Error(`content/posts/${file}: needs "export const slug" and "export const title"`);
  const relatedSrc = src.match(/^export const related\s*=\s*(\[[^\]]*\])/m)?.[1];
  return {
    file,
    slug,
    title,
    h1: str(src, "h1") ?? title,
    description: str(src, "description"),
    crumb: str(src, "crumb"),
    datePublished: str(src, "datePublished"),
    dateModified: str(src, "dateModified"),
    draft: /^export const draft\s*=\s*true\b/m.test(src),
    related: relatedSrc ? (JSON.parse(relatedSrc) as string[]) : [],
  };
}

/** Every post file, drafts included. */
export function allPosts(): PostMeta[] {
  if (!fs.existsSync(/*turbopackIgnore: true*/ DIR)) return [];
  return fs
    .readdirSync(/*turbopackIgnore: true*/ DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parse(f, fs.readFileSync(path.join(/*turbopackIgnore: true*/ DIR, f), "utf8")));
}

/** Posts this build serves. Drafts count only when includeDrafts is true. */
export function publishedPosts(includeDrafts = showDrafts()): PostMeta[] {
  return allPosts().filter((p) => includeDrafts || !p.draft);
}
