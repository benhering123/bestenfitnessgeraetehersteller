# SEO plan (seo-geo-mastery, before writing), /fitnessgeraete-hersteller-auswaehlen, 2026-11-26

## Intent
- Primary keyword: "fitnessgeräte hersteller worauf achten" (keyword-map.json, owner = this URL, role primary, volume 0 = no volume measured, intent "solution").
- No secondary keyword in keyword-map.json is owned by this URL. Semantic variants used naturally: "Fitnessgeräte-Hersteller auswählen", "Hersteller für Studiogeräte", "Kriterien für die Herstellerwahl", Service, Ersatzteile, Garantie, Lieferzeit, Angebot.
- Search intent: informational with commercial follow-up. The reader is choosing a maker (not machines, not a grade of equipment) and wants a list of criteria plus how to test each one.
  Distinct from the money page (which maker, comparison) and from the sister cluster posts on Garantie, Service/Ersatzteile, Angebote vergleichen, Lieferzeit: this post is the hub of the worauf-achten cluster, one H2 per criterion, each linking deeper.
- Audience fixed by SPEC: B2B, new-build studio owners (300–800 m²), DE/AT/CH. No home gym, no used equipment, no takeovers.
- Type: worauf-achten. Two-layer method with its own outline (not the appybee order). Third person for makers, "Sie" for the reader. No ranking, no "beste".

## Keyword placement
| Keyword / entity | Placement |
|---|---|
| fitnessgeräte hersteller worauf achten (primary, close variant "Fitnessgeräte-Hersteller ... worauf achten") | title start, H1 start, first H2 heading + sentence 1, meta description, data line |
| Direktvertrieb / Händler | H2 2 |
| Service, Ersatzteile | H2 3 |
| Garantie, Gewährleistung (Wikipedia entity) | H2 4 |
| Lieferzeit, Liefertermin | H2 5 |
| Individualisierung, Studioplanung | H2 6 |
| Preis, Angebot, Leasing | H2 7 |

## Metadata
- Title (fixed by link-map.json, 50 chars): `Fitnessgeräte-Hersteller auswählen: worauf achten?`
- H1 (fixed by link-map.json): `Fitnessgeräte-Hersteller auswählen: Worauf Sie achten sollten`
- Meta description (≤ 155): `Fitnessgeräte-Hersteller auswählen: Worauf Sie bei Vertrieb, Service, Garantie, Lieferzeit und Angebot achten. Sieben Kriterien mit Herstellerangaben.`
- URL: flat `/fitnessgeraete-hersteller-auswaehlen`.
- crumb: `Hersteller auswählen`

## Internal links (link-map.json links_out, anchors verbatim, all in body)
- /fitnessgeraete-hersteller-vergleich: "Übersicht der Fitnessgeräte-Hersteller" (H2 1)
- /fitnessgeraete-hersteller-deutschland: "Herkunft der Hersteller" (H2 2)
- /garantie-fitnessgeraete-hersteller: "Garantiebedingungen prüfen" (H2 4)
- /fitnessgeraete-angebote-vergleichen: "Angebote Punkt für Punkt vergleichen" (H2 7)
- related export: ["/service-und-ersatzteile-hersteller", "/garantie-fitnessgeraete-hersteller", "/fitnessgeraete-angebote-vergleichen"]
- Extra contextual link (not in link map, cluster sibling): /service-und-ersatzteile-hersteller in H2 3. Unpublished targets render as plain text via SmartLink until they go live.

## Outbound
- Gewährleistung (Wikipedia, de) in H2 4. Competitor values linked to the maker source URL from data/manufacturers/*.json via SourceLink (nofollow noopener, new tab). telju.de links followed.

## Schema
BlogPosting + BreadcrumbList from PostLayout; FAQPage from the MDX (faqPageSchema); HowTo for the numbered checklist in H2 9 (inline JSON-LD, procedural section).

## GEO
First H2 = primary satisfaction block ≤ 120 words, answer in sentence 1 (seven criteria), scope (Deutschland, Österreich, Schweiz; gewerbliche Studios; Stand November 2026) inside the block. Each later H2 opens with a gated Layer 1 that names makers and numbers verbatim with "Stand November 2026".
