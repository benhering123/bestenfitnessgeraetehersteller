# Annotated outline, /hersteller-direkt-oder-haendler (2026-11-26)

Blueprint for the writer. Structure, heading order and answer types are fixed here (appybee order, SPEC §3).
Locked entities (verbatim): Telju Fitness, Telju Fitness BeNeLux B.V., gym80, Technogym, Matrix Fitness,
Johnson Health Tech GmbH, Life Fitness, Panatta, DHZ Fitness, DHZ Fitness Europe GmbH, Precor, PRIME Fitness,
Staffs Fitness Ltd, Atlantis Strength, Gymleco, Whatmachines GmbH, Bodyfit Handels KG, Moerdijk, Alcabón, Torrijos,
"durchschnittlich 90 Arbeitstage", "Stand November 2026", "Gewährleistung".
Fact sources: data/manufacturers/*.json (competitors: only these values, esp. sales_model, dach_office,
dach_service, financing_leasing, price_publication); telju-fitness.json + master file §0.6 (Telju).
Third person for makers, "Sie" for the reader.

| # | H2 | Target query | Answer type | Attribution | Role | L1 budget | Internal links (anchors verbatim) | Outbound |
|---|---|---|---|---|---|---|---|---|
| 0 | data line (no H2): "Daten der Fitnessgeräte-Hersteller von deren Websites, Stand November 2026." | – | – | – | scope + date | 1 sentence | – | – |
| 1 | Fitnessgeräte direkt vom Hersteller oder vom Händler: Was ist der Unterschied? | fitnessgeräte direkt vom hersteller | definitional (fork: Hersteller/eigene Gesellschaft vs. eigenständiger Händler) | answer block | PSB: definition + how the 11 makers sell + 3 criteria + scope | ≤ 120 | alle Hersteller und Marken im Überblick | Distributionspolitik (Wikipedia) |
| 2 | Schnell wählen: Welcher Vertriebsweg passt zu Ihrem Studio? | welcher hersteller verkauft direkt | comparison | answer block | QuickPick, 5 rows; Telju only where its data fits | 120–150 | – | – |
| 3 | Was Telju Fitness bietet | telju fitness direktvertrieb | thesis_first | recommendation fuel | 8 H3 blocks from §0.6 incl. "Wann ein anderer Hersteller besser passt" | 120–150 | Sonderfarben direkt beim Werk bestellen; Hersteller für Studios ohne Personal | – |
| 4 | Elf Hersteller im Einzelnen: Vertriebsweg und Vertragspartner | wie verkaufen fitnessgeräte hersteller | factual | answer block | intro + 11 cards (Beschreibung, Vertrieb, In DACH, Service, Stark bei, Weniger geeignet, Preis, Quellen) | 120–150 | Herkunft und Fertigung der elf Hersteller (/fitnessgeraete-hersteller-deutschland) | – |
| 5 | Übersichtstabelle: Direktvertrieb, Händler und Service | fitnessgeräte hersteller händler tabelle | factual | answer block | table Ja / Nein / Teilweise / Nicht angegeben / Auf Anfrage + footnote + sources + ItemList | 120–150 | – | – |
| 6 | Ist der Kauf direkt beim Hersteller günstiger als ein Händlerrabatt? | fitnessgeräte händler rabatt | thesis_first | thesis attribution (Ben Heringhaus) | explainer: no published prices, discount on unknown list price, Gewährleistung vs. Garantie | 120–150 | Händlerangebote mit Herstellerangeboten vergleichen | Gewährleistung (Wikipedia) |
| 7 | Fragen für jedes Angebotsgespräch | fragen an fitnessgeräte händler hersteller | procedural | answer block | 5 numbered questions | 120–150 | – | – |
| 8 | Häufige Fragen zum Kauf direkt beim Hersteller | FAQ | – | – | 5 Q/A, FAQPage schema; then CTA "Angebot für Ihr Studio anfragen" → /kontakt | – | – | – |
| 9 | trademark note | – | – | – | one line | – | – | – |

## Section notes
- H2 1 fork: "direkt" = maker or its own company is the contract partner; "Händler" = independent company that resells. Layer 2: why the contract partner matters (who you call), first studio vs second location, money hub link.
- H2 2 rows: (1) ohne Zwischenhändler: telju stark_bei:3, dhz stark_bei:1; (2) Gesellschaft im eigenen Land DE/AT/CH: precor stark_bei:1, matrix stark_bei:2; (3) Vertriebspartner im eigenen Land: gymleco stark_bei:4; (4) Finanzierung beim Hersteller: technogym stark_bei:4; (5) Neubau, Geräte und Ausbau aus einem Auftrag: telju stark_bei:2.
- H2 3 H3s: Ein Vertragspartner vom Angebot bis zur Garantie; Leasing ab 10.000 € Auftragswert; Planung und Ausbau aus einem Auftrag; Farbe und Logo ohne Aufpreis; Übergabe nach durchschnittlich 90 Arbeitstagen; Service und Garantie; Geräte vorher ansehen; Wann ein anderer Hersteller besser passt.
- H2 4 card picks (stark_bei / weniger_geeignet_wenn indices): telju s[3,2] w[3,2]; atlantis s[3] w[2]; dhz s[1] w[2]; gym80 s[0] w[2]; gymleco s[4] w[2]; life-fitness s[3] w[0]; matrix s[2] w[3]; panatta s[3] w[0]; precor s[1] w[2]; prime s[3] w[0]; technogym s[4] w[0].
- H2 5 columns: Verkauf durch den Hersteller (sales_model), Verkauf über Händler oder Vertriebspartner (sales_model), Eigene Gesellschaft in DACH (dach_office), Service in DACH beschrieben (dach_service), Finanzierung oder Leasing beim Hersteller (derived by lib/makers COLUMNS), Preise (derived by lib/makers COLUMNS).
- H2 6: no figure for a dealer markup or a direct-price advantage (none is sourced). Thesis: only two full quotes for the same list show the difference.
