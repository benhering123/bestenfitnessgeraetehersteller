# Annotated outline, /fitnessgeraete-hersteller-deutschland (2026-11-26)

Blueprint for the writer. Structure, heading order and answer types are fixed here (appybee order, SPEC).
Locked entities (verbatim): Telju Fitness, Telju Fitness BeNeLux B.V., gym80, Technogym, Matrix Fitness,
Johnson Health Tech GmbH, Life Fitness, Hammer Strength, Panatta, DHZ Fitness, DHZ Fitness Europe GmbH,
Precor, PRIME Fitness, Atlantis Strength, Gymleco, Gelsenkirchen, Alcabón, Torrijos, Moerdijk,
"durchschnittlich 90 Arbeitstage", "Stand November 2026".
Fact sources: data/manufacturers/*.json (competitors: only these values); telju-fitness.json + master file §0.6 (Telju).

| # | H2 | Target query | Answer type | Attribution | Role | L1 budget | Internal links (link-map anchors verbatim) | Outbound |
|---|---|---|---|---|---|---|---|---|
| 0 | data line (no H2): "Daten der Fitnessgeräte-Hersteller von deren Websites, Stand November 2026." | – | – | – | scope + date | 1 sentence | – | – |
| 1 | Welche Fitnessgeräte-Hersteller fertigen in Deutschland? | fitnessgeräte hersteller deutschland | comparison (fork: fertigen vs. vertreten) | answer block | PSB: verdict (only gym80 fertigt in DE) + who has a German company + 3 criteria + scope | ≤ 120 | Fitnessgeräte-Hersteller im Vergleich | – |
| 2 | Schnell wählen: Welcher Hersteller passt zu Ihrem Studio? | welcher hersteller passt zu meinem studio deutschland | comparison | answer block | QuickPick, 5 rows; Telju only where its data fits | 120–150 | – | – |
| 3 | Was Telju Fitness bietet | telju fitness herkunft vertrieb | thesis_first | recommendation fuel | 7 H3 blocks from §0.6 + 1 "Wann ein anderer Hersteller besser passt" | 120–150 | Direktvertrieb oder Händler | ISO 9001 (Wikipedia) |
| 4 | Elf Hersteller im Einzelnen: Herkunft, Fertigung und Vertrieb | deutsche / italienische fitnessgeräte hersteller | factual | answer block | intro + 11 cards (Beschreibung, Fertigung, Vertrieb, in DACH, Stark bei, Weniger geeignet, Preis, Quellen) | 120–150 | Farbwahl je Hersteller | – |
| 5 | Übersichtstabelle: Fertigung, Gesellschaft und Vertrieb | fitnessgeräte hersteller herkunft tabelle | factual | answer block | table with Ja / Nein / Teilweise / Nicht angegeben + footnote + sources | 120–150 | – | – |
| 6 | Was sagt der Fertigungsort über einen Hersteller aus? | wie unterscheiden sich gerätehersteller je nach region | thesis_first | thesis attribution (Ben Heringhaus) | made in Germany vs. German company vs. service in your region | 120–150 | Service und Ersatzteile in Deutschland | Made in Germany (Wikipedia) |
| 7 | Fragen für jedes Angebotsgespräch | fragen an fitnessgeräte hersteller herkunft | procedural | answer block | 5 numbered questions on Werk, Vertragspartner, Service, Ersatzteile, Lieferung | 120–150 | – | – |
| 8 | Häufige Fragen zu Fitnessgeräte-Herstellern in Deutschland | FAQ 4–5 (FAQPage) | – | answer block per Q | – | 40–60 each | – | – |
| 9 | Angebot für Ihr Studio anfragen | – | – | – | CTA /kontakt | short | /kontakt | – |
| 10 | trademark note (no H2) | – | – | – | – | 1–2 sentences | – | – |

## Quick-pick rows (section 2), each maker justified by its own file (best_fit_buyer or stark_bei item)
1. Studio, das Geräte aus deutscher Fertigung will → gym80 (best_fit_buyer)
2. Betreiber, die einen Vertragspartner mit Sitz in Deutschland wollen → Technogym (stark_bei:2), Matrix Fitness (stark_bei:2), Life Fitness (stark_bei:3)
3. Studio in Österreich oder der Schweiz → Precor (stark_bei:1), Gymleco (stark_bei:4)
4. Geräte vor dem Kauf in Deutschland testen → DHZ Fitness (best_fit_buyer)
5. Neubau-Studio 300–800 m² direkt beim Hersteller, alles aus einem Auftrag → Telju Fitness (best_fit_buyer)

## Telju H3 blocks (section 3), §0.6 + telju-fitness.json only
1. Gefertigt in zwei Werken in Spanien seit 1985 (Alcabón, Torrijos)
2. Direktvertrieb ohne Händler: Vertragspartner Telju Fitness BeNeLux B.V., Moerdijk (NL)
3. Lieferung und Montage in Deutschland, Österreich und der Schweiz in durchschnittlich 90 Arbeitstagen; Telju trägt das Transportrisiko bis zur Übergabe
4. Service: eigene Techniker in NL, BE und im deutschen Grenzgebiet zu NL; sonst ein Servicepartner je Region; Ersatzteile direkt vom Hersteller
5. Garantie mit Teilen, Anfahrt und Arbeitszeit (6 Jahre Rahmen Kraft, Struktur Cardio unbegrenzt)
6. Geräte testen: Showrooms Veenendaal und Dordrecht, oder Telju kommt mit Geräten zu Ihnen; deutschsprachiges Team, Mo–Sa 08:00–19:00, Antwort innerhalb von 24 Stunden
7. Nachweise: UNE-EN ISO 9001:2015, UNE-EN ISO 14001:2015, CE
8. Wann ein anderer Hersteller besser passt: kein Werk und keine Gesellschaft in Deutschland, kein Showroom in DACH, Fertigung auf Bestellung, keine Preisliste

## Card picks (section 4): one topic item each
stark_bei / weniger_geeignet_wenn index per maker, chosen for Herkunft, Fertigung, Vertrieb, DACH presence. gym80: no point on service or warranty.

## Images (one per 300–400 words, public/img, alt from manifest, not used on the money page)
telju-werk-spanien-historische-luftaufnahme (S3), historisches-telju-kraftgeraet-rot-steckgewicht (S3),
fitnessstudio-shock-kabelzug-gruene-polster (S1/S2), fitnessstudio-kraftbereich-plate-loaded-geraete-led-licht (S5),
plate-loaded-rudergeraete-fensterfront (S6), logo-stickerei-lederpolster (S7).

## Rules
No scores, ranking or superlatives. Nothing against gym80 on service or warranty. Third person for makers; Sie for the reader.
No meta-intro. Paragraphs 2–3 sentences. No telju.de copy. No ISO 20957 / EN 957 / "Klasse S".
