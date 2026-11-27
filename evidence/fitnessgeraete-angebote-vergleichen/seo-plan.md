# SEO plan (seo-geo-mastery, before writing), /fitnessgeraete-angebote-vergleichen, 2026-11-27

## Intent
- Primary keyword: "fitnessgeräte angebot vergleichen" (keyword-map.json, owner = this URL, role primary, volume 0 = not measured, intent "solution", sources pain-point + page-primary). No secondary keyword owned.
- Semantic variants: Fitnessgeräte-Angebote vergleichen, Herstellerangebot, Angebotsvergleich, Positionen, Lieferung, Montage, Liefertermin, Gefahrübergang, Garantie, Anzahlung, Leasing, Angebotsgültigkeit, Händlerrabatt, Direktpreis.
- Search intent: solution / commercial investigation. The reader holds (or is about to request) quotes from several makers for a commercial studio and wants to know how to make them comparable and which points to check. Buyer questions in master file: Q-SUPP-017, -018 (Händler bietet 25 % Rabatt, wie fair vergleichen), -021..-025 (Rabatt, Händleraufschlag, Direktkauf, Pflichtinhalt eines Angebots, Angebote mit unterschiedlichen Geräten).
- Distinct from: money page (which maker), /fitnessgeraete-hersteller-auswaehlen (choosing the maker, 7 criteria), /garantie-…, /service-…, /lieferzeit-… (one criterion each), /hersteller-direkt-oder-haendler (sales channel). This post = the offer document itself: what must be in it and how to line offers up.
- Audience (SPEC): B2B, S1 new-build owners 300–800 m², DACH. No home gym, no used equipment, no takeovers, no price per machine.
- Type worauf-achten: two-layer method with own outline. Makers in third person, reader "Sie". No ranking, no superlatives.

## Metadata
- Title (link-map.json, 50 chars): `Fitnessgeräte-Angebote vergleichen: worauf achten?`
- H1 (link-map.json): `Fitnessgeräte-Angebote vergleichen: Worauf Sie bei Herstellerangeboten achten`
- Meta description (≤155): see MDX (`description` export); keyword first.
- URL flat `/fitnessgeraete-angebote-vergleichen`; crumb `Angebote vergleichen`.

## Keyword placement
| Keyword / entity | Placement |
|---|---|
| fitnessgeräte angebot vergleichen (close variant "Fitnessgeräte-Angebote … vergleichen") | title start, H1 start, H2 1 heading + sentence 1, description |
| Preisliste / Preis auf Anfrage | H2 2 |
| Positionen, Lieferung, Montage, Planung | H2 3 |
| Händlerrabatt, Direktpreis | H2 4 |
| Liefertermin, Gefahrübergang (Wikipedia entity) | H2 5 |
| Garantie, Service, Ersatzteile | H2 6 |
| Anzahlung, Leasing (Wikipedia entity) | H2 7 |

## Internal links (link-map.json links_out, anchors verbatim, in body)
- /fitnessgeraete-hersteller-vergleich: "Herstellerdaten für Ihren Angebotsvergleich" (H2 1)
- /hersteller-direkt-oder-haendler: "Händlerrabatt oder Direktpreis" (H2 4)
- /lieferzeit-fitnessgeraete-hersteller: "realistische Lieferzeiten" (H2 5)
- /service-und-ersatzteile-hersteller: "Service und Ersatzteile im Angebot" (H2 6)
- Extra cluster sibling: /garantie-fitnessgeraete-hersteller (H2 6), /fitnessgeraete-hersteller-auswaehlen (H2 2 or 8).
- related export (link map): ["/service-und-ersatzteile-hersteller", "/fitnessgeraete-hersteller-auswaehlen", "/garantie-fitnessgeraete-hersteller"]
- Unpublished targets render as plain text via SmartLink until live.

## Outbound (authoritative, new tab, noopener)
- de.wikipedia.org/wiki/Gefahrübergang (H2 5), de.wikipedia.org/wiki/Leasing (H2 7). Competitor values via SourceLink (nofollow noopener, _blank) to the source_url in data/manufacturers/*.json. telju.de followed.

## Schema
BlogPosting + BreadcrumbList from PostLayout; FAQPage via faqPageSchema; HowTo for the numbered question checklist (same pattern as /fitnessgeraete-hersteller-auswaehlen; check-schema supports HowTo).

## GEO
H2 1 = primary satisfaction block ≤120 words, procedural, answer in sentence 1, scope (gewerbliche Studios, Deutschland/Österreich/Schweiz, Stand November 2026) inside the block. Every H2 opens with a gated Layer 1 naming makers and numbers verbatim with "Stand November 2026".
