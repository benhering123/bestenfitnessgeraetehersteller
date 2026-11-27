# Humanizer pass: /fitnessgeraete-angebote-vergleichen (2026-11-27)

Scope: review of the full post after lint round 2. Rule: do not over-shorten; keep subjects and the conversational frame.

## What still read as machine written
- Nearly every Layer 2 ended on a "Bei/Für einen zweiten Standort ..." sentence. Five sections in a row closing on the same move reads as a template.
- FAQ 2 heading "Ist das günstigste Angebot das beste?" used "beste", which the site avoids for makers and which invites a superlative answer.

## Changes
- Removed the closing second-site sentence in the Liefertermin and Zahlung sections; kept it where it carries a distinct question (table per address, service per address, dealer per region). Each removed sentence was a repeat of a question asked elsewhere, so no fact or instruction was lost.
- FAQ 2 heading -> "Ist das günstigste Angebot automatisch die richtige Wahl?"; answer unchanged in substance.
- FAQ 4: dropped the drafter's claim that the other ten makers publish no offer validity (not in data/manufacturers/*.json); now tells the reader to ask each maker for the date.

## Checked and kept
- No significance inflation, promotional words, -ing glosses, vague attributions, negative parallelisms or false-contrast framing.
- No sentence cut to a fragment; subjects kept. Word count 2472 -> 2441.
- Remaining three-item lists are facts; see lint-rounds.md.
