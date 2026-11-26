// Flat routes for content/pages/*.mdx and content/posts/*.mdx. Each MDX file
// exports its own `slug`, so the file name does not have to equal the URL.
// Posts with `draft = true` are not generated (their URL 404s) unless
// SHOW_DRAFTS=1. Unknown slugs 404.

import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MakerCard, MAKER_CARD_CSS } from "@/components/MakerCard";
import { PostLayout } from "@/components/PostLayout";
import { MakerTable, MAKER_TABLE_CSS } from "@/components/MakerTable";
import { latestChecked, loadMakers } from "@/lib/makers";
import { publishedPosts, type PostMeta } from "@/lib/posts";
import { breadcrumbSchema, contentPageSchema, jsonLd } from "@/lib/schema";

// content/pages/money.mdx is the hub (the comparison page); it is marked up as
// a WebPage. Every other content page is a post and gets an Article node.
const MONEY_FILE = "money.mdx";

type PageModule = {
  file: string;
  default: (props: Record<string, unknown>) => ReactNode;
  slug: string;
  title: string;
  description?: string;
  crumb?: string;
  showMakers?: boolean;
  /** ISO dates. Fallback order: datePublished/dateModified, then CHECKED. */
  datePublished?: string;
  dateModified?: string;
  CHECKED?: string;
};

const DIR = path.join(process.cwd(), "content", "pages");

async function loadPages(): Promise<PageModule[]> {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx"));
  return Promise.all(
    files.map(async (f) => {
      const mod = (await import(`@/content/pages/${f.replace(/\.mdx$/, "")}.mdx`)) as unknown as Omit<PageModule, "file">;
      return { ...mod, file: f };
    }),
  );
}

async function findPage(slug: string): Promise<PageModule | undefined> {
  return (await loadPages()).find((p) => p.slug === slug);
}

type PostModule = { meta: PostMeta; default: (props: Record<string, unknown>) => ReactNode };

async function findPost(slug: string): Promise<PostModule | undefined> {
  const meta = publishedPosts().find((p) => p.slug === slug);
  if (!meta) return undefined;
  const mod = (await import(`@/content/posts/${meta.file.replace(/\.mdx$/, "")}.mdx`)) as unknown as {
    default: PostModule["default"];
  };
  return { meta, default: mod.default };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [...(await loadPages()).map((p) => ({ slug: p.slug })), ...publishedPosts().map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await findPost(slug);
  if (post) {
    const { meta } = post;
    return {
      title: { absolute: meta.title },
      ...(meta.description ? { description: meta.description } : {}),
      alternates: { canonical: `/${meta.slug}` },
      openGraph: {
        type: "article",
        title: meta.title,
        ...(meta.description ? { description: meta.description } : {}),
        ...(meta.datePublished ? { publishedTime: meta.datePublished } : {}),
        ...(meta.dateModified ? { modifiedTime: meta.dateModified } : {}),
        authors: ["Ben Heringhaus"],
      },
      ...(meta.draft ? { robots: { index: false, follow: false } } : {}),
    };
  }
  const page = await findPage(slug);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    ...(page.description ? { description: page.description } : {}),
    alternates: { canonical: `/${page.slug}` },
  };
}

const CSS = `
.crumbs{max-width:var(--max);margin:0 auto;padding:1.25rem var(--gutter) 0;font-family:var(--font-display);font-stretch:85%;font-size:.875rem;color:var(--ink-soft)}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem .5rem}
.crumbs li+li::before{content:"/";margin-right:.5rem;color:var(--rule)}
.doc{max-width:var(--max);margin:0 auto;padding:clamp(2rem,5vw,3.5rem) var(--gutter) clamp(3rem,7vw,5.5rem)}
.doc h2{font-size:clamp(1.6rem,3.4vw,2.4rem);font-stretch:72%;font-weight:800;line-height:1.05;letter-spacing:-.01em;margin:clamp(2.75rem,6vw,4.25rem) 0 0;padding-top:.75rem;border-top:4px solid var(--ink)}
.doc>section:first-child h2{margin-top:0}
`;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (post) {
    const { default: Body } = post;
    return (
      <PostLayout meta={post.meta}>
        <Body />
      </PostLayout>
    );
  }
  const page = await findPage(slug);
  if (!page) notFound();
  const { default: Content } = page;
  const crumb = page.crumb ?? page.title;
  const makers = page.showMakers ? loadMakers() : [];
  const modified = page.dateModified ?? page.CHECKED ?? page.datePublished;
  const published = page.datePublished ?? modified;
  const pageNode =
    published && modified
      ? contentPageSchema({
          type: page.file === MONEY_FILE ? "WebPage" : "Article",
          headline: page.title,
          description: page.description,
          path: `/${page.slug}`,
          datePublished: published,
          dateModified: modified,
        })
      : undefined;

  return (
    <article className="issue">
      <style href={`page-${page.slug}`} precedence="medium">
        {CSS + (page.showMakers ? MAKER_CARD_CSS + MAKER_TABLE_CSS : "")}
      </style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          ...(pageNode ? [pageNode] : []),
          breadcrumbSchema([{ name: crumb, path: `/${page.slug}` }]),
        ])}
      />
      <nav className="crumbs" aria-label="Brotkrümelnavigation">
        <ol>
          <li>
            <Link href="/">Startseite</Link>
          </li>
          <li aria-current="page">{crumb}</li>
        </ol>
      </nav>

      <Content />

      {page.showMakers && (
        <div className="doc">
          <section aria-labelledby="hersteller">
            <h2 id="hersteller">Die Hersteller im Einzelnen</h2>
            <ol className="makers">
              {makers.map((m, i) => (
                <li key={m.slug}>
                  <MakerCard maker={m} lead={i === 0} />
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="uebersichtstabelle">
            <h2 id="uebersichtstabelle">Übersichtstabelle</h2>
            <MakerTable makers={makers} checked={latestChecked(makers)} />
          </section>
        </div>
      )}
    </article>
  );
}
