# SEO plan (seo-geo-mastery, before writing), /garantie-fitnessgeraete-hersteller, 2026-11-27

## Intent
- Primary keyword: "garantie fitnessgeräte" (keyword-map.json: volume 0, intent "problem", sources pain-point + page-primary).
- Secondary (owner = this URL): "gewährleistung fitnessgeräte gewerblich" (volume 0, intent "problem").
- Reading of the query for this site: a B2B buyer (new-build studio, 300–800 m², DE/AT/CH) compares warranty statements in maker offers and wants to know (a) what the warranty legally is versus the statutory Gewährleistung, (b) how to read component-level terms, exclusions and conditions, (c) what each maker publishes. Problem intent, not transactional. Master context: OBJ-05 "What does the warranty cover?" (73 mentions), Q-SERV-005 "What is a commercial warranty?", Q-SERV-024 "legal minimum or real commercial warranty?", AI-Q08 "warranty per component for commercial use".
- Constraints: no ranking/scores/superlatives; nothing negative about gym80 on warranty (gym80's 25-year frame term is stated neutrally as published); Telju's shorter frame term (6 years) stated openly; per master §1692/HOLE-03 Telju does not position on warranty years, leads with what the claim pays and repair speed.

## Keyword placement
| Keyword | Placement |
|---|---|
| garantie fitnessgeräte | title start, H1 start, H2 1 + sentence 1, meta description, H2 3 heading ("Garantie von Fitnessgeräten") |
| gewährleistung fitnessgeräte gewerblich | H2 2 heading + Layer 1 sentence 1, FAQ 1 |
| garantie rahmen / garantiebedingungen / ausschlüsse | H2 4, H2 6 |

## Metadata
- Title (fixed by link-map.json, 59 chars): `Garantie bei Fitnessgeräten: Herstellerangaben richtig lesen`
- H1 (fixed): `Garantie bei Fitnessgeräten: Worauf Sie bei Herstellerangaben achten`
- Description (≤155): `Garantie bei Fitnessgeräten: Fristen je Bauteil, Ausschlüsse, Gewährleistung im B2B-Kauf. Angaben von elf Herstellern mit Quellen, Stand November 2026.`
- URL flat `/garantie-fitnessgeraete-hersteller`, crumb "Garantie".

## Schema
BlogPosting + BreadcrumbList from PostLayout; FAQPage from MDX (faqPageSchema). No HowTo (buyer checklist, not a procedure with a result). No ItemList (frame-warranty table is not a product comparison list).

## GEO
First H2 = primary satisfaction block ≤120 words, definitional, scope "gewerbliche Studios in Deutschland, Österreich und der Schweiz, Stand November 2026" inside it. Every H2 opens with a gated Layer 1. Competitor values only from data/manufacturers/*.json field frame_warranty (+ notes), each with a nofollow SourceLink; Telju from telju-fitness.json and master §0.6.2 + warranty table 2026-11-12, §5.1.11 TF-WA-04/05/06/07 (not overridden by §0.6).
Outbound authoritative: Wikipedia "Garantie (Recht)" not used; Wikipedia "Gewährleistung"; gesetze-im-internet.de § 377 HGB (government).
