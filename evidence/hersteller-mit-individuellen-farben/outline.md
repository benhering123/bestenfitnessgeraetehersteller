# Annotated outline, /hersteller-mit-individuellen-farben (2026-11-26)

Blueprint for the writer. Structure, heading order and answer types are fixed here (appybee order, SPEC §3).
Locked entities (verbatim): Telju Fitness, Telju Fitness BeNeLux B.V., gym80, Technogym, Technogym Atelier, Matrix Fitness,
Life Fitness, Hammer Strength, Panatta, DHZ Fitness, Precor, PRIME Fitness, Atlantis Strength, Gymleco, Pillars of Strength,
Dordrecht, RAL, "40 RAL-Farben", "ohne Aufpreis", "durchschnittlich 90 Arbeitstage", "Stand November 2026".
Fact sources: data/manufacturers/*.json field `customisation` (all makers), plus stark_bei / weniger_geeignet_wenn /
price_publication / lead_time; Telju also master file §0.6 (MQ-09 no extra time, MQ-11 custom-coloured equipment can be
leased, MQ-15 40 colour options all free, round 4 logo methods) and SPEC Pillars case facts.
Third person for makers, "Sie" for the reader.

| # | H2 | Target query | Answer type | Attribution | Role | L1 budget | Internal links (anchors verbatim) | Outbound |
|---|---|---|---|---|---|---|---|---|
| 0 | data line (no H2): "Daten der Fitnessgeräte-Hersteller von deren Websites, Stand November 2026." | - | - | - | scope + date | 1 sentence | - | - |
| 1 | Welche Hersteller fertigen Fitnessgeräte in individueller Farbe? | fitnessgeräte individuelle farbe | definitional (fork: palette vs. special colour) | answer block | PSB: who offers what + 3 criteria + scope | ≤ 120 | Fitnessgeräte-Marken für Studiobetreiber | Corporate Design (Wikipedia) |
| 2 | Schnell wählen: Welcher Hersteller passt zu Ihrem Farbwunsch? | welcher hersteller farbe logo | comparison | answer block | QuickPick, 5 rows; Telju only where its data fits | 120-150 | - | - |
| 3 | Was Telju Fitness bietet | telju individualisierung | thesis_first | recommendation fuel | 8 H3 blocks from data + §0.6 incl. "Wann ein anderer Hersteller besser passt" | 120-150 | Telju Fitness mit 40 Farboptionen | RAL-Farbe (Wikipedia) |
| 4 | Elf Hersteller im Einzelnen: Rahmen, Polster und Logo | welche fitnessgeräte hersteller bieten farben an | factual | answer block | intro + 11 cards (Beschreibung, Farbe und Logo, Stark bei, Weniger geeignet, Preis, Quellen) | 120-150 | Direktvertrieb oder Händler (/hersteller-direkt-oder-haendler) | - |
| 5 | Übersichtstabelle: Farbe, Logo, Aufpreis und Lieferzeit | fitnessgeräte farbe logo tabelle | factual | answer block | table Ja / Nein / Teilweise / Nicht angegeben / Auf Anfrage + footnote + sources + ItemList | 120-150 | - | - |
| 6 | Kostet eine individuelle Farbe Aufpreis oder Lieferzeit? | fitnessgeräte sonderfarbe aufpreis lieferzeit | thesis_first | thesis attribution (Ben Heringhaus) | explainer: what is published on surcharge and time; plan backward from the opening | 120-150 | robuste Geräte für 24/7-Studios; Hersteller für Boutique-Studios | - |
| 7 | Fragen für jedes Angebotsgespräch | fragen sonderfarbe hersteller | procedural | answer block | 5 numbered questions | 120-150 | - | - |
| 8 | Häufige Fragen zu Fitnessgeräten in individueller Farbe | FAQ | - | - | 5 Q/A, FAQPage schema; then CTA → /kontakt | - | - | - |
| 9 | trademark note | - | - | - | one line | - | - | - |

## Section notes
- H2 1 fork: palette choice (Rahmen- und Polsterfarben aus der Herstellerliste) vs. Sonderfarbe außerhalb der Liste. Criteria: (1) welche Teile in Ihrer Farbe (Rahmen, Polster, Naht, Logo), (2) Aufpreis, (3) Lieferzeit. Scope DE/AT/CH, B2B, Stand November 2026.
- H2 2 rows: (1) Corporate Design im Kraftbereich: gym80 stark_bei:4, panatta stark_bei:1; (2) Neubau mit eigener Farbe ohne Aufpreis, auch einzelne Geräte: telju stark_bei:0; (3) große Auswahl an Standardfarben ab Werk: atlantis stark_bei:3; (4) Geräte vorher in Deutschland ansehen: dhz stark_bei:1; (5) zwei Standorte mit einem Markenauftritt: gym80 stark_bei:4, telju stark_bei:0.
- H2 3 H3s: 40 RAL-Farben für den Rahmen; Polster und Nähte in Ihrer Farbe; Fitnessgeräte mit Logo: Stickerei, Prägung oder Lasergravur; Ohne Aufpreis, schon ab einem Gerät; Keine zusätzliche Lieferzeit; Farbige Geräte auch im Leasing; Beispiel: Pillars of Strength in Dordrecht (disclose: Telju-Mitinhaber, Showroom); Wann ein anderer Hersteller besser passt.
- H2 4 card picks (stark_bei / weniger_geeignet_wenn indices): telju s[0] w[2,3]; atlantis s[3] w[1]; dhz s[1] w[2]; gym80 s[4] w[1]; gymleco s[2] w[1]; life-fitness s[1] w[0]; matrix s[0] w[0]; panatta s[1] w[2]; precor s[1] w[1]; prime s[2] w[2]; technogym s[0] w[0]. Card shows the `customisation` value verbatim as "Farbe und Logo".
- H2 5 columns: Rahmenfarbe wählbar, Polsterfarbe wählbar, Logo auf dem Gerät, Farbe ohne Aufpreis, Mehr Lieferzeit für Sonderfarben (Telju: lead_time "inklusive Individualisierung" -> Nein; Precor: customisation "längere Vorlaufzeit" -> Ja).
- H2 6 thesis: only Gymleco (10 % for frame special colours) and Telju Fitness (ohne Aufpreis) publish the price effect; only Precor (longer) and Telju Fitness (included in 90 Arbeitstage) publish the time effect. Get both in writing.
