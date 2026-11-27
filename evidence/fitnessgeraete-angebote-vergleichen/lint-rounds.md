# write-right lint rounds (scripts/lint.py --lang de --profile blog)
Input: prose extracted from the MDX (headings, paragraphs, checklist, FAQ, CTA; figure captions and trademark line excluded), see final-prose.md.
Drafts: write-right-drafter agent, phase 1 (Layer 1 blocks, then gated) and phase 2 (Layer 2, FAQ, CTA).
- Round 1 (lint-1.json): 2477 words, 1 hard failure: rule of three, 28 lists. Soft: nominalisation 2.2/100, 4 curly quotes, 3 headings flagged as title case.
- Edits: cut 8 discretionary lists (Kriterien "Service und Garantie", "Farbe und Aufstellung", "Techniker oder Partner", Telju Positionen sentence, FAQ 1 list, FAQ 2 list, FAQ 5 source sentence, checklist intro "Geräteliste, Grundriss und Eröffnungstermin").
- Round 2 (lint-2.json): 1 hard failure left: rule of three, 20 lists, all factual (DACH scope, maker lists, positions, warranty coverage, checklist questions). Kept, same handling as the sibling posts (Orwell rule 6: cutting an item changes the fact).
- Final after humanizer (lint-final.json): 2441 words, 175 sentences, Wiener Sachtextformel 9.2 (cap 9, rewrite above 11: reported, not mangled), longest sentence 25, mean 13.9, 0 banned words/phrases/structures, 0 em dashes, 0 passive. Soft flags left: nominalisation 2.0 (at cap), German „“ quotes (correct for German), headings capitalise nouns per German grammar (not title case).
