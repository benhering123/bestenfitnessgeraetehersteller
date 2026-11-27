# SEO plan (seo-geo-mastery, before writing), /service-und-ersatzteile-hersteller, 2026-11-26

## Intent
- Primary keyword: "fitnessgeräte ersatzteile" (90/mo, KD 0, keyword-map.json intent "problem").
- Secondary (keyword-map.json owner = this URL): "ersatzteile fitnessgeräte" (90), "ersatzteile für fitnessgeräte" (90), "fitnessgeräte reparatur" (70), "sportgeräte ersatzteile" (30), "fitnessgeräte service" (20), "seilzug fitnessgerät ersatzteil" (10).
- SERP reading: the head term is mostly parts shops (consumer and mixed). The page cannot and should not compete as a shop. It serves the B2B reading of the query in two forks, both in the first H2:
  (a) "Ein Gerät im Studio steht still, woher kommt das Teil?" → the maker or its service partner, with model and serial number;
  (b) "Ich kaufe Geräte, wie prüfe ich Ersatzteile und Service vorher?" → the checklist (main body).
- Audience fixed by SPEC: B2B, new-build studio owners 300–800 m² in DE/AT/CH. No home gym, no used equipment, no parts shop.
- No ranking, no "beste"; nothing negative about gym80 on service or warranty; no ISO 20957 / EN 957 / Klasse S.

## Keyword placement
| Keyword | Placement |
|---|---|
| fitnessgeräte ersatzteile (primary) | title start, H1 start, first H2 + sentence 1, meta description |
| ersatzteile für fitnessgeräte / ersatzteile fitnessgeräte | H2 2 heading, Layer 1 of H2 4 |
| fitnessgeräte reparatur | H2 5 heading (Reparatur und Garantie), FAQ |
| fitnessgeräte service | H2 6 (Wartungsvertrag / Service), table caption |
| seilzug fitnessgerät ersatzteil | H2 4 (Verschleißteile: Seile, Seilrollen), FAQ |
| sportgeräte ersatzteile | FAQ 1 wording |

## Metadata
- Title (fixed by link-map.json, 53 chars): `Fitnessgeräte-Ersatzteile und Service: worauf achten?`
- H1 (fixed by link-map.json): `Fitnessgeräte-Ersatzteile und Service: Worauf Sie beim Hersteller achten sollten`
- Meta description (≤ 155 chars): see MDX `description` export; checked in seo-post-check.md.
- URL: flat `/service-und-ersatzteile-hersteller`.

## Schema
BlogPosting + BreadcrumbList from PostLayout; FAQPage from the MDX (faqPageSchema). No HowTo: the checklist is a buyer checklist, not a procedure with a result. No ItemList: the service table is not a comparison of products.

## GEO
First H2 = primary satisfaction block ≤ 120 words, forks (a)/(b), scope "gewerbliche Studios in Deutschland, Österreich und der Schweiz, Stand November 2026" within 200 words.
Every H2 opens with a gated Layer 1. Competitor values only from data/manufacturers/*.json, each with a nofollow source link; Telju values from telju-fitness.json and master file §0.6 (MQ-01..04, warranty table 2026-11-12, contact).
Outbound authoritative: Wikipedia "Gewährleistung", Wikipedia "Verschleißteil".
