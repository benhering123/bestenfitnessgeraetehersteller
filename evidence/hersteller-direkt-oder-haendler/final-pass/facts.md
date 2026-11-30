# Fact recheck, final pass 2026-11-30

Sources: data/manufacturers/*.json (sales_model, dach_service, financing_leasing, price_publication, lead_time, legal_entity), TELJU-MASTER-CONTEXT §0.6, Ben's fixed decisions.

| Claim | Source | Action |
|---|---|---|
| Telju sells only direct, no dealers | telju-fitness.json sales_model | kept |
| PRIME sells to DACH via one dealer (Staffs Fitness Ltd); Gymleco via two partners | prime-fitness / gymleco dach_office | kept |
| "übrige acht" sell themselves and via dealers or leave it open | 11 − Telju − PRIME − Gymleco = 8; sales_model fields | kept |
| gym80, Technogym, Matrix, Life Fitness, Precor: German company + partners | legal_entity, sales_model | kept |
| DHZ via DHZ Fitness Europe GmbH, Velten; dealers not stated | dhz-fitness legal_entity, sales_model | kept |
| Matrix + Precor companies in DE and CH, Precor also Vienna | legal_entity | kept |
| Technogym financing/leasing for companies | technogym financing_leasing | kept |
| Telju leasing from 10.000 €, 50/50 without Bonitätsprüfung, partner leasing | telju financing_leasing | kept |
| Named contact, weekly contact during concept; quote binding one month | §0.6.4 MQ-10, §0.6.5 MQ-17 | kept |
| Flooring can be leased, installation cannot | §0.6.5 MQ-11 | kept |
| 3D planning 1.500 €, deducted fully > 50.000 €, else 1.000 €; 247toegang | §0.6.1 TC-10, TC-08 | kept |
| 40 frame colours, logo free from one machine; no extra lead time | customisation; §0.6.4 MQ-09 | kept |
| 90 Arbeitstage; freight risk to handover; 10 of 11 publish no lead time | lead_time; §0.6.8 MQ-24; lead_time fields (gym80 "Keine Lieferzeit veröffentlicht", 9 × nicht angegeben) | kept |
| Warranty 6 years frame / unlimited cardio structure, incl. parts, travel, labour | frame_warranty; §0.6.8 warranty table | kept |
| Phone Mo–Sa 08:00–19:00; answer within 24 h | §0.6.2; §0.6.8 round 4 | kept |
| Showrooms Veenendaal and Dordrecht; Telju visits with machines | §0.6.8 showrooms; §0.6.3 MQ-07 | kept |
| 9 of 11 sell via dealers/partners/distributors | sales_model (all except Telju, DHZ) | kept |
| Financing with described offer: Telju, Technogym; DHZ, Matrix, Precor mention without terms | financing_leasing | kept |
| 9 of 11 publish no prices; Telju entry price 1.800 €; PRIME USD list prices | price_publication | kept |
| DHZ own service team; Precor own customer service in DE | dach_service | kept |
| Gewährleistung against the seller | outbound Wikipedia link already in post | kept |

No claim deleted. No location, superlative, gym80-negative or banned-standard wording found.
