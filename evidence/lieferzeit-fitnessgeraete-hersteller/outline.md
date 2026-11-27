# Annotated outline, /lieferzeit-fitnessgeraete-hersteller (2026-11-27)

Type: worauf-achten → two-layer method, own outline.
Locked entities (verbatim): Telju Fitness, Telju Fitness BeNeLux B.V., gym80, Precor, Gymleco, Atlantis Strength, DHZ Fitness, Technogym, Matrix Fitness, Life Fitness, Panatta, PRIME Fitness, "durchschnittlich 90 Arbeitstage", "Auftragsbestätigung", "Übergabe", "Stand November 2026", "Deutschland, Österreich und der Schweiz", "§ 286 BGB", Pillars of Strength.
Fact sources: data/manufacturers/*.json lead_time (+ notes, customisation for Precor colours, production_locations); Telju: telju-fitness.json lead_time, production_locations; master §0.6.4 (MQ-08 scope of 90 days, estimated date at order then steered to exact date, interior built in parallel; MQ-09 colour/logo no extra time; MQ-10 named contact, weekly contact during design), §0.6.8 (MQ-24 freight risk until handover; AEO 47 permit before ordering recommended), §0.6.5 MQ-17 quote binding one month; SPEC Pillars facts (83 Tage Produktion + 3 Tage Aufbau). NOT used: "always meets the date" (orchestrator rule).

| # | H2 | Target query | Answer type | Attribution | Role | L1 budget | Internal links | Outbound |
|---|---|---|---|---|---|---|---|---|
| 0 | data line "Angaben der Hersteller von deren Websites, Stand November 2026." | – | – | – | scope + date | 1 sentence | – | – |
| 1 | Wie lang ist die Lieferzeit für Fitnessgeräte? | lieferzeit fitnessgeräte | factual (PSB) | answer block | definition (Auftragsbestätigung → Übergabe), 10 of 11 makers publish no figure, Telju durchschnittlich 90 Arbeitstage; scope DACH B2B Nov 2026 | ≤120 | – | – |
| 2 | Was die Hersteller zur Lieferzeit angeben | lieferzeit fitnessgeräte hersteller | factual | answer block | lead_time table of 11 makers; gym80 AGB, Atlantis quote, Gymleco destination, DHZ factory page | 120–150 | Lieferzeiten der Hersteller im Überblick | maker sources (nofollow) |
| 3 | Aus welchen Phasen die Lieferzeit besteht | lieferzeit fitnessgeräte phasen | definitional | answer block | phases: Auftragsbestätigung, Freigabe, Produktion, Transport, Montage, Übergabe; Arbeitstage vs Kalendertage (90 AT = 18 Wochen à 5 Tage ohne Feiertage) | 120–150 | – | – |
| 4 | Verlängern Sonderfarben und Logos die Lieferzeit? | lieferzeit sonderfarbe fitnessgeräte | factual | answer block | Precor longer lead time for custom frame/upholstery (source); Telju no extra time; others not stated → ask | 120–150 | – | – |
| 5 | Den Liefertermin vom Eröffnungstermin rückwärts planen | liefertermin fitnessstudio eröffnung planen | procedural (HowTo) | answer block | 6 steps | 120–150 | – | – |
| 6 | Liefertermin im Vertrag festhalten: verbindlich oder ungefähr | liefertermin vertrag verbindlich | definitional | answer block | verbindlicher vs ungefährer Termin (gym80 AGB as example), § 286 BGB calendar date, Gefahrübergang, keine Rechtsberatung | 120–150 | – | § 286 BGB, Wikipedia Gefahrübergang |
| 7 | Wie Telju Fitness die Lieferzeit regelt | telju fitness lieferzeit | thesis_first | thesis attribution (Telju Fitness) + recommendation fuel | thesis: plan backward from the opening date, get the date in writing; facts §0.6.4; Pillars case with disclosure; average ≠ promise; H3 "Wann ein anderer Hersteller besser passt" | 120–150 | Telju Fitness mit 90 Arbeitstagen bis zum fertigen Studio | telju.de/ueber-uns (followed) |
| 8 | Fragen zur Lieferzeit für jedes Angebotsgespräch | fragen lieferzeit fitnessgeräte angebot | procedural | answer block | 5 numbered questions | 120–150 | worauf Sie bei Herstellern achten; Ersatzteilversorgung nach der Lieferung | – |
| 9 | Häufige Fragen zur Lieferzeit für Fitnessgeräte | FAQ 5 (FAQPage) | – | per Q | – | 40–70 each | – | – |
| 10 | Angebot für Ihr Studio anfragen | – | – | – | CTA /kontakt | short | /kontakt | – |
| 11 | trademark note | – | – | – | – | 1 sentence | – | – |

Images (pool site=hersteller; all are already used elsewhere, the least-used are reused): telju-werk-spanien-historische-luftaufnahme (H2 3, Produktion), beinpresse-hack-squat-trainingsflaeche (H2 2), plate-loaded-rudergeraete-fensterfront (H2 5), fitnessstudio-trainingsflaeche-fensterfront (H2 6), telju-fitness-team (H2 7), kurzhantelablage-hantelbaenke-braunes-leder (H2 8).
