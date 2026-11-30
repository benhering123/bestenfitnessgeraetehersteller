# Fact recheck, 2026-11-30

Sources: data/manufacturers/*.json, TELJU-MASTER-CONTEXT §0.6, Ben's fixed decisions (brief).

| Claim | Source | Action |
|---|---|---|
| Only gym80 manufactures in Germany (Gelsenkirchen, >60.000 m²) | gym80.production_locations | kept |
| Six makers with a German company (gym80, Technogym, Matrix/Johnson Health Tech GmbH, Life Fitness, DHZ, Precor) | *.legal_entity | kept |
| Technogym Neu-Isenburg, Matrix Frechen, Life Fitness Unterschleißheim | *.legal_entity / dach_office | kept |
| Precor Wien and Lausanne; Gymleco partners Whatmachines GmbH / Bodyfit Handels KG | precor.legal_entity, gymleco.dach_office | kept |
| DHZ showroom Berlin >700 m² | dhz-fitness.dach_office | kept |
| Matrix factory Taiwan, DHZ own factory China, PRIME USA, Atlantis Canada, Panatta Apiro, Technogym Cesena + Malý Krtíš, Gymleco Eskilstuna | *.production_locations | kept |
| Life Fitness and Precor publish no production site | *.production_locations = nicht angegeben | kept |
| Atlantis >45 authorised dealers; Technogym direct + distributors | *.sales_model | kept |
| 10 of 11 publish no lead time; Telju 90 Arbeitstage | *.lead_time (gym80: "Keine Lieferzeit veröffentlicht") | kept, verified count |
| gym80 technician within 24 h by e-mail; Matrix 48 h window | gym80/matrix dach_service | kept (neutral wording on gym80) |
| Panatta service from Italy with German service address; PRIME dealer Staffs Fitness Ltd | panatta.dach_service, prime-fitness.legal_entity | kept |
| Telju since 1985, Alcabón + Torrijos, direct sales, Telju Fitness BeNeLux B.V. Moerdijk | telju-fitness.json; Ben decision | kept |
| Telju >500 studios in Europe | §0.6.3 MQ-05 | kept |
| Own technicians NL/BE/German border regions, service partner per region elsewhere; parts without fixed term | §0.6.2 MQ-01/MQ-02 | kept |
| Freight risk until handover | §0.6.8 MQ-24 | kept |
| Warranty 6 years frame strength, unlimited cardio structure, incl. parts/travel/labour | telju-fitness.frame_warranty; §0.6.8 warranty table; MQ-04 | kept |
| Showrooms Veenendaal + Dordrecht; Telju brings machines | §0.6.8 showrooms; MQ-07 | kept |
| Phone Mo–Sa 08:00–19:00, answer within 24 h | §0.6.2 contact; §0.6.8 response time | kept |
| ISO 9001:2015 / ISO 14001:2015 / CE | §0.6.8 certificates | kept |
| Single machines from 1.800 €, no price list | telju-fitness.price_publication | kept |
| Table: "Jede Zelle nennt Ja/Nein/..." while first column holds country names | ROWS data | text corrected (first column = Herkunftsland) |

Banned-term check: no lifespan years, no Schaum, no ISO 20957/EN 957/Klasse S, no sister-site names, no ranking. Nothing deleted as unsourced.
