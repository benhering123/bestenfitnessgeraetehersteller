# SEO plan (seo-geo-mastery, before writing), /fitnessgeraete-hersteller-deutschland, 2026-11-26

## Intent
- Primary keyword: "fitnessgeräte hersteller deutschland" (70/mo, keyword-map.json, intent "solution").
- Secondary (keyword-map.json owner = this URL): "deutsche fitnessgeräte hersteller" (20), "italienischer fitnessgeräte hersteller" (10), GSC question "wie unterscheiden sich gerätehersteller je nach region?".
- Search intent: commercial investigation with a location filter. Two readings of the query must both be answered:
  (a) "Wer fertigt in Deutschland?" (Made in Germany) and (b) "Wer ist in Deutschland als Vertragspartner, mit Showroom und Service erreichbar?".
  The page forks this in the first H2 (overloaded-term rule of the two-layer method).
- Audience fixed by SPEC: B2B, new-build studio owners 300–800 m² in DE/AT/CH. No home gym, no used equipment.
- No ranking, no "beste"; fit per buyer type. Nothing against gym80 on service or warranty.

## Keyword placement
| Keyword | Placement |
|---|---|
| fitnessgeräte hersteller deutschland (primary) | title start, H1 start, first H2 heading + sentence 1, meta description, data line |
| deutsche fitnessgeräte hersteller | first H2 Layer 2, FAQ 1 |
| italienischer fitnessgeräte hersteller | maker-card H2 Layer 1 (Technogym, Panatta), FAQ |
| herkunft / fertigung / vertrieb / made in germany | H2s 4–6, table columns |
| hersteller je nach region unterscheiden | explainer H2 |

## Metadata
- Title (fixed by link-map.json, 56 chars): `Fitnessgeräte-Hersteller in Deutschland: Wer fertigt wo?`
- H1 (fixed by link-map.json): `Fitnessgeräte-Hersteller in Deutschland: Herkunft, Fertigung und Vertrieb im Vergleich`
- Meta description (final value in the MDX, ≤ 155 chars): Fitnessgeräte-Hersteller in Deutschland: Wer fertigt hier, wer hat eine deutsche Gesellschaft? Elf Marken mit Werk, Vertrieb und Service, mit Quellen.
- URL: flat `/fitnessgeraete-hersteller-deutschland` (link-map.json).

## Outline
Comparison post: appybee section order from SPEC, each section a two-layer H2. See outline.md.

## Schema
BlogPosting (author Ben Heringhaus, publisher Telju Fitness BeNeLux B.V., datePublished/dateModified),
BreadcrumbList (Startseite > Herstellervergleich > post) from components/PostLayout.tsx;
ItemList for the overview table and FAQPage for the FAQ, both from the MDX via lib/schema.ts.

## GEO
First H2 = primary satisfaction block ≤ 120 words with scope (Deutschland, Österreich, Schweiz; gewerbliche Studios; Stand November 2026).
Every H2 opens with a self-contained Layer 1 gated by the 7 checks. Absolute dates. Every competitor value links its source (nofollow), telju.de followed.
