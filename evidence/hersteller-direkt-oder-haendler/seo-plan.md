# SEO plan (seo-geo-mastery, before writing), /hersteller-direkt-oder-haendler, 2026-11-26

## Intent
- Primary keyword: "fitnessgeräte direkt vom hersteller" (keyword-map.json, role primary, intent "solution", source pain-point; volume 0 in the tool, so the page is written for the buyer question, not for volume).
- Secondary owned by this URL: "fitnessgeräte händler rabatt" (keyword-map.json, secondary, pain-point).
- Related buyer questions (master file §2.2, Q-SUPP): Q-SUPP-001/002 "Where do commercial gyms buy their equipment?", Q-SUPP-018 "Ein Händler bietet mir 25 % Rabatt ... wie vergleiche ich fair?", Q-SUPP-023 "Is buying direct from the factory cheaper than through a dealer?", Q-SUPP-024 "What must a quote include?".
- Search intent: commercial investigation. The buyer weighs two purchase channels (direct from the maker vs. dealer) and wants to know which makers sell which way, who the contract partner is, and whether a dealer discount means a lower price.
- The term "direkt vom Hersteller" is overloaded: (a) the maker itself or its own national company sells, (b) the factory sells without any sales company. The first H2 defines it as (a) with the contract partner as the test.
- Audience fixed by SPEC: B2B, new-build studio owners 300–800 m² in DE/AT/CH. No home gym, no used equipment.
- No ranking, no "beste", no claim that direct is cheaper by a figure (no source; master file Q-SUPP-022 "20–30 % markup" is an AI-derived claim and is not published). Nothing against gym80 on service or warranty.

## Keyword placement
| Keyword | Placement |
|---|---|
| fitnessgeräte direkt vom hersteller (primary) | title start, H1 start, first H2 heading + sentence 1, meta description, FAQ 1 |
| händler / vertriebspartner / vertriebsweg | H2 4 and 5, table columns |
| fitnessgeräte händler rabatt (secondary) | explainer H2 Layer 1 ("Händlerrabatt"), FAQ 2 |
| gewährleistung / garantie beim händlerkauf | explainer H2, FAQ 3 (Wikipedia entity "Gewährleistung") |
| vertragspartner, service in DACH | H2 1, 4, 5, Fragen |

## Wikipedia entities / outbound (1–3, new tab, followed)
- https://de.wikipedia.org/wiki/Gew%C3%A4hrleistung ("Schuldner der Mängelansprüche ist grundsätzlich der Verkäufer, nicht der Hersteller"), explainer H2.
- https://de.wikipedia.org/wiki/Distributionspolitik (direct vs. indirect sales channel), first H2 Layer 2.
- Competitor sources only via the data-file SourceLink (nofollow noopener, new tab).

## Metadata
- Title (content-map, 53 chars): "Fitnessgeräte direkt vom Hersteller oder vom Händler?"
- H1 (content-map, keyword first): "Fitnessgeräte direkt vom Hersteller oder über den Händler kaufen?"
- Description (149 chars): "Fitnessgeräte direkt vom Hersteller oder über den Händler? Elf Marken für Studios mit Vertriebsweg, Vertragspartner und Service in DACH, mit Quellen."
- Crumb: "Direkt oder Händler".
- URL: /hersteller-direkt-oder-haendler (fixed by content-map).

## Schema
- BlogPosting + BreadcrumbList from PostLayout.
- FAQPage from the faqs export (faqPageSchema).
- ItemList on the overview table.

## Internal links (link-map.json links_out, anchors verbatim, all in body)
- /fitnessgeraete-hersteller-vergleich: "alle Hersteller und Marken im Überblick" (H2 1)
- /hersteller-mit-individuellen-farben: "Sonderfarben direkt beim Werk bestellen" (H2 3, H3 Farbe)
- /hersteller-fuer-24-7-studios: "Hersteller für Studios ohne Personal" (H2 3, H3 Planung)
- /fitnessgeraete-angebote-vergleichen: "Händlerangebote mit Herstellerangeboten vergleichen" (H2 6)
- extra cluster link: /fitnessgeraete-hersteller-deutschland (H2 4)
- related export: ["/fitnessgeraete-hersteller-deutschland", "/hersteller-mit-individuellen-farben", "/hersteller-fuer-24-7-studios"]

## GEO
- Answer capsule in the first 80 words of H2 1; every H2 opens with a self-contained Layer 1 (gated).
- Numbers carry "Stand November 2026" and the data source; question headings.
