// Frame for every post in content/posts: breadcrumbs (Startseite > hub > post),
// one H1, the byline row with author, date and ownership disclosure, the MDX
// body, and the related-posts block. Emits BlogPosting and BreadcrumbList
// JSON-LD; sections inside the body add their own FAQPage or ItemList nodes.

import type { ReactNode } from "react";
import Link from "next/link";
import { Byline } from "@/components/Byline";
import { RelatedPosts, RELATED_CSS } from "@/components/RelatedPosts";
import type { PostMeta } from "@/lib/posts";
import { moneyPage } from "@/lib/routes";
import { breadcrumbSchema, contentPageSchema, jsonLd, type Crumb } from "@/lib/schema";

export const POST_CSS = `
.crumbs{max-width:var(--max);margin:0 auto;padding:1.25rem var(--gutter) 0;font-family:var(--font-display);font-stretch:85%;font-size:.875rem;color:var(--ink-soft)}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem .5rem}
.crumbs li+li::before{content:"/";margin-right:.5rem;color:var(--rule)}
.post p.post__data{margin:0 0 2rem;font-family:var(--font-display);font-stretch:90%;font-size:.875rem;color:var(--ink-soft)}
.doc{max-width:var(--max);margin:0 auto;padding:clamp(2rem,5vw,3.5rem) var(--gutter) clamp(3rem,7vw,5.5rem)}
.doc h2{font-size:clamp(1.6rem,3.4vw,2.4rem);font-stretch:72%;font-weight:800;line-height:1.05;letter-spacing:-.01em;margin:clamp(2.75rem,6vw,4.25rem) 0 0;padding-top:.75rem;border-top:4px solid var(--ink)}
.doc>h2:first-child,.doc>.post__data+h2{margin-top:0}
.post>p,.post>ul,.post>ol,.post>h3,.post>.post__faq{max-width:62ch}
.post p,.post li{hyphens:auto}
.post p{margin:1em 0 0}
.post h2+p{margin-top:1rem}
.post h3{font-size:clamp(1.125rem,2vw,1.35rem);font-stretch:80%;font-weight:700;line-height:1.2;margin:2rem 0 0}
.post ol,.post ul{padding-left:1.4rem;margin:1em 0 0}
.post li{margin-bottom:.5em}
.post ol>li::marker{font-family:var(--font-display);font-weight:700}
.post figure{margin:2rem 0 0;max-width:46rem}
.post figure img{display:block;width:100%;height:auto;background:var(--rule)}
.post figcaption{margin-top:.4rem;font-family:var(--font-display);font-stretch:90%;font-size:.8125rem;color:var(--ink-soft)}
.post__faq h3{margin-top:1.75rem}
.post__cta{margin-top:1.5rem;display:inline-block;background:var(--marker);color:var(--ink);font-family:var(--font-display);font-stretch:85%;font-weight:700;padding:.75rem 1.1rem;text-decoration:none;border:2px solid var(--ink);min-height:44px}
.post__cta:hover{background:var(--ink);color:var(--marker)}
.post__tm{margin-top:2.5rem!important;font-size:.8125rem;color:var(--ink-soft)}
`;

export function PostLayout({ meta, children }: { meta: PostMeta; children: ReactNode }) {
  const path = `/${meta.slug}`;
  const hub = moneyPage();
  const crumbs: Crumb[] = [
    ...(hub ? [{ name: hub.crumb ?? hub.title ?? hub.slug, path: `/${hub.slug}` }] : []),
    { name: meta.crumb ?? meta.title, path },
  ];
  const modified = meta.dateModified ?? meta.datePublished;
  const published = meta.datePublished ?? modified;

  return (
    <article className="issue">
      <style href="post" precedence="medium">
        {POST_CSS + RELATED_CSS}
      </style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          ...(published && modified
            ? [
                contentPageSchema({
                  type: "BlogPosting",
                  headline: meta.h1.length <= 110 ? meta.h1 : meta.title,
                  description: meta.description,
                  path,
                  datePublished: published,
                  dateModified: modified,
                }),
              ]
            : []),
          breadcrumbSchema(crumbs),
        ])}
      />
      <nav className="crumbs" aria-label="Brotkrümelnavigation">
        <ol>
          <li>
            <Link href="/">Startseite</Link>
          </li>
          {crumbs.map((c, i) =>
            i === crumbs.length - 1 ? (
              <li key={c.path} aria-current="page">
                {c.name}
              </li>
            ) : (
              <li key={c.path}>
                <Link href={c.path}>{c.name}</Link>
              </li>
            ),
          )}
        </ol>
      </nav>

      <header className="issue__head">
        <h1 className="issue__title">{meta.h1}</h1>
        {modified && <Byline author="Ben Heringhaus" checked={modified} />}
      </header>

      <div className="doc post">{children}</div>

      <RelatedPosts related={meta.related} self={path} />
    </article>
  );
}
