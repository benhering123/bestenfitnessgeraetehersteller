// "Weiterlesen" block under every post. It lists the post's related posts from
// the link map (the `related` export of the post) that this build publishes,
// and always ends with the hub, so the block is never empty. Unpublished and
// draft posts are left out entirely: no title, no plain-text placeholder.

import { publishedPosts } from "@/lib/posts";
import { moneyPage } from "@/lib/routes";

export const RELATED_CSS = `
.related{max-width:var(--max);margin:0 auto;padding:0 var(--gutter) clamp(3rem,7vw,5rem)}
.related h2{font-size:clamp(1.25rem,2.4vw,1.6rem);font-stretch:80%;font-weight:800;line-height:1.1;margin:0;padding-top:.75rem;border-top:4px solid var(--ink)}
.related ul{list-style:none;margin:1rem 0 0;padding:0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr))}
.related li{border-top:1px solid var(--rule);padding-top:.75rem}
.related a{font-family:var(--font-display);font-stretch:85%;font-weight:700;font-size:1.0625rem;line-height:1.25}
.related p{margin:.35rem 0 0;font-size:.9375rem;color:var(--ink-soft)}
`;

type Item = { href: string; title: string; description?: string };

export function RelatedPosts({ related, self }: { related: string[]; self: string }) {
  const live = new Map(publishedPosts().map((p) => [`/${p.slug}`, p]));
  const items: Item[] = related
    .filter((href) => href !== self && live.has(href))
    .map((href) => {
      const p = live.get(href)!;
      return { href, title: p.title, description: p.description };
    });
  const hub = moneyPage();
  if (hub?.title) items.push({ href: `/${hub.slug}`, title: hub.title });

  if (items.length === 0) return null;
  return (
    <aside className="related" aria-labelledby="weiterlesen">
      <h2 id="weiterlesen">Weiterlesen</h2>
      <ul>
        {items.map((it) => (
          <li key={it.href}>
            <a href={it.href}>{it.title}</a>
            {it.description && <p>{it.description}</p>}
          </li>
        ))}
      </ul>
    </aside>
  );
}
