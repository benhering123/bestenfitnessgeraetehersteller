# SEO plan (seo-geo-mastery, before writing), /fitnessgeraete-hersteller-vergleich, 2026-11-26

## Intent
- Primary keyword: "fitnessgeräte hersteller" (260/mo, keyword-map.json, intent "solution").
- Search intent: commercial investigation. The searcher wants a list of makers of commercial
  gym equipment and a way to choose between them. Brand-list intent ("fitnessgeräte marken",
  "gym geräte marken") and verdict intent ("welche marke hat die besten fitnessgeräte?") sit
  on the same URL.
- Audience fixed by SPEC: B2B, new-build studio owners 300–800 m² in DE/AT/CH. No home gym.
- Answer the "best brand" question honestly: no overall winner (UWG §6, SPEC "no ranking");
  fit per studio type instead.

## Keyword placement
| Keyword | Placement |
|---|---|
| fitnessgeräte hersteller (primary) | H1 start ("Fitnessgeräte-Hersteller"), title start, disclosure line (sentence 1), first H2 sentence 1, meta description |
| hersteller von fitnessgeräten / hersteller fitnessgeräte | first H2 Layer 1 / Layer 2 |
| fitnessgeräte marken, gym geräte marken | H2 of the maker cards, FAQ |
| profi fitnessgeräte hersteller | first H2 Layer 2 (gewerbliche vs. private Geräte) |
| welche marke hat die besten fitnessgeräte / beste fitnessgeräte marke | explainer H2 heading + FAQ |

## Metadata
- Title (fixed by link-map.json, 60 chars): `Fitnessgeräte-Hersteller im Vergleich: 11 Marken für Studios`
- H1 (fixed by link-map.json): `Fitnessgeräte-Hersteller im Vergleich: 11 Marken für gewerbliche Studios`
- Meta description (see final value in content/pages/money.mdx, ≤ 155 chars).

## Outline (section order from SPEC, appybee structure adapted)
See outline.md (annotated, per H2: query, answer type, attribution mode, locks, links).

## Schema
BreadcrumbList (page.tsx), ItemList (MakerTable), FAQPage (in money.mdx via lib/schema.ts).

## GEO
First H2 is the primary satisfaction block (≤ 120 words). Every H2 opens with a self-contained
Layer 1. Dates absolute (November 2026). Every competitor value has a source link.
