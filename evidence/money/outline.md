# Annotated outline, /fitnessgeraete-hersteller-vergleich (2026-11-26)

Blueprint for the writer. Structure, heading order and answer types are fixed here.
Locked entities (spell verbatim everywhere): Telju Fitness, Telju Fitness BeNeLux B.V., gym80,
Technogym, Matrix Fitness, Life Fitness, Hammer Strength, Panatta, DHZ Fitness, Precor,
PRIME Fitness, Atlantis Strength, Gymleco, Heavy Lifters Line, SHOCK, PEAK,
1:1-Kraftübertragung, "Steckgewicht bis 160 kg", "durchschnittlich 90 Arbeitstage".

Fact sources: data/manufacturers/*.json (competitors: only these values), telju-fitness.json
plus master file §0.6 (Telju). Data date: November 2026 (latest `checked` 2026-11-26).

| # | H2 | Target query | Answer type | Attribution | Role | Depth (L1 budget) | Internal links (link-map anchors, verbatim) | Outbound |
|---|---|---|---|---|---|---|---|---|
| 0 | (disclosure line, no H2) "Daten der Fitnessgeräte-Hersteller von deren Websites, Stand November 2026." | – | – | – | scope + date | 1 sentence | – | – |
| 1 | Welche Fitnessgeräte-Hersteller gibt es für gewerbliche Studios? | fitnessgeräte hersteller | definitional | answer block | primary satisfaction block: definition + 3 criteria + scope (DE/AT/CH, B2B, Stand November 2026) | ≤ 120 | worauf Sie bei der Herstellerwahl achten | – |
| 2 | Schnell wählen: Welcher Hersteller passt zu welchem Studio? | welcher fitnessgeräte hersteller passt zu meinem studio | comparison | answer block | verdict-by-fit table (QuickPick, 5 rows); Telju only in rows where its data fits | 120–150 | Fitnessgeräte-Hersteller aus Deutschland; Hersteller für 24/7-Studios; Hersteller für Boutique- und PT-Studios; Hersteller, die in Ihrer Wunschfarbe fertigen | – |
| 3 | Was Telju Fitness bietet | was bietet telju fitness | thesis_first | recommendation fuel | operator's own offer, 7 H3 blocks from §0.6 | 120–150 | Telju Fitness als Hersteller; Erfahrungen mit Telju Fitness | ISO 9001 (Wikipedia) |
| 4 | Fitnessgeräte-Marken im Einzelnen: elf Hersteller | fitnessgeräte marken | factual | answer block | intro to the 11 maker cards (rendered from data) | 120–150 | – | – |
| 5 | Übersichtstabelle: elf Hersteller im direkten Vergleich | fitnessgeräte hersteller vergleich tabelle | factual | answer block | intro + MakerTable; reading notes | 120–150 | Garantieangaben richtig lesen; Lieferzeiten der Hersteller; Service und Ersatzteile prüfen | – |
| 6 | Welche Marke hat die besten Fitnessgeräte? | welche marke hat die besten fitnessgeräte | thesis_first | thesis attribution | no single best brand; fit beats rank; how this page compares | 120–150 | direkt beim Hersteller oder über einen Händler kaufen | UWG § 6 (gesetze-im-internet.de) |
| 7 | Fragen für jedes Angebotsgespräch | welche fragen an fitnessgeräte hersteller stellen | procedural | answer block | 5 numbered questions | 120–150 | Angebote verschiedener Hersteller vergleichen | CE-Kennzeichnung (Wikipedia) |
| 8 | Häufige Fragen zu Fitnessgeräte-Herstellern | FAQ (4–5, 40–60 words each, FAQPage schema) | – | answer block per Q | – | – | – | – |
| 9 | Angebot für Ihr Studio anfragen | – | – | – | CTA to /kontakt | short | /kontakt | – |
| 10 | (trademark note, no H2) | – | – | – | – | 1–2 sentences | – | – |

## Quick-pick rows (section 2), each maker justified only by its own file's best_fit_buyer / stark_bei
1. Neubau-Studio 300–800 m² (erstes Studio, zweiter Standort, Umbau) → Telju Fitness (best_fit_buyer)
2. Kraftstudio mit schweren Steckgewichten → gym80 (best_fit_buyer), Atlantis Strength (best_fit_buyer), PRIME Fitness (best_fit_buyer)
3. Kraft und Cardio von einem Hersteller → Life Fitness (best_fit_buyer), Matrix Fitness (best_fit_buyer), Gymleco (stark_bei[2])
4. Service, Finanzierung und Niederlassung in DACH → Technogym (best_fit_buyer), Precor (best_fit_buyer)
5. Eigenes Design in Farbe und Logo → Panatta (best_fit_buyer), gym80 (stark_bei[4]), Telju Fitness (stark_bei[0])
6. Knappes Budget, Geräte vorab im Showroom in Deutschland testen → DHZ Fitness (best_fit_buyer)

## Telju H3 blocks (section 3), §0.6 + telju-fitness.json only
1. Komplettausbau in durchschnittlich 90 Arbeitstagen (production + delivery + installation from order; interior built meanwhile; named contact)
2. 40 Farboptionen und Logo ohne Aufpreis, ab einem Gerät; no extra time
3. Heavy Lifters Line: Steckgewicht bis 160 kg, 200 kg optional at horizontal leg press; SHOCK + Heavy Lifters 1:1-Kraftübertragung; PEAK plate-loaded
4. Garantie: 6 Jahre Rahmen (Kraft), Struktur unbegrenzt (Cardio); parts, travel, labour included
5. Service und Erreichbarkeit: in-person repair NL, BE, German regions bordering NL; elsewhere a service partner per region; phone 08:00–19:00 Mo–Sa; reply within 24 h
6. Preise, Planung und Leasing: ab 1.800 € pro Gerät; 3D-Planung 1.500 € (fully credited above 50.000 €, 1.000 € below); 50/50 model, leasing from 10.000 €, only companies, about 9,6 % depending on size and term
7. Herkunft und Nachweise: since 1985, two plants in Spain (Alcabón, Torrijos), UNE-EN ISO 9001:2015 and 14001:2015, CE; over 500 studios in Europe, over 30 in BeNeLux in the past two years; showrooms Veenendaal and Dordrecht or visit with machines
Plus Telju's real limits (from its weniger_geeignet_wenn): no home gyms, no used equipment, not for delivery in a few weeks, no price list.

## Images (one per 300–400 words, public/img, alt from manifest)
fitnessstudio-trainingsflaeche-fensterfront (after S1), grosses-fitnessstudio-orange-kabelzugtuerme-shock (S2),
telju-fitness-team, gesticktes-logo-lederpolster-braun, telju-shock-schulterpresse (S3),
beinpresse-hack-squat-trainingsflaeche (S5), kurzhantelablage-hantelbaenke-braunes-leder (S6), fitnessstudio-kirche-kabelzug-hantelbank (S7).

## Rules
No scores, ranking or superlatives. Nothing against gym80 on service or warranty. Third person
for makers; Sie for the reader. No meta-intro. Paragraphs 2–3 sentences. No telju.de copy.
