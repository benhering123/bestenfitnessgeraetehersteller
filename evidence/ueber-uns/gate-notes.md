# Layer-1 gate, /ueber-uns (2026-11-26)

Results: `gate-results.json`. Six Layer-1 blocks (five template H2s plus the lead of
"Fakten auf einen Blick"), all pass on the first attempt, score 100.

How each check was decided:
- word_budget, entity_consistency, no_context_dependency, attribution_ready: computed by
  script from content/ueber-uns.mdx (word count against the budget, locked spellings,
  a list of back-reference phrases, "Telju Fitness" named in sentence 1).
- self_contained, answer_first, type_match: judged by the writer, block by block:
  - Was Telju Fitness macht (definitional, first H2, budget 120, 71 words): sentence 1 defines
    what Telju Fitness does; scope (DACH, B2B) and the check date sit in the lede above it,
    inside the first 200 words of the page; no meta-intro.
  - Was Telju Fitness unterscheidet (thesis_first): sentence 1 names the five differentiators;
    evidence follows; scope line "Herstellerangaben, Stand 26. November 2026" closes. No
    competitor named, nothing against gym80 on service or warranty.
  - Wer Telju Fitness nutzt (factual): segment list first, then size, counts, exclusions.
    "In den letzten 2 Jahren" rewritten as "in den zwei Jahren bis November 2026".
  - Das Team hinter Telju Fitness (factual): founders and roles with years.
  - So arbeitet Telju Fitness (procedural): step count and contact person first, then
    channels and times, then the prerequisite (permit before ordering).
  - Fakten auf einen Blick (factual): fact, then source and date.
- "Häufige Fragen" has no prose Layer 1; each FAQ answer opens with the direct answer and
  names Telju Fitness, so each one stands alone (40 to 60 words each).

Deviation: Layer 1 and Layer 2 were drafted in one pass and the gate ran on the finished
Layer 1 blocks, rather than gating each Layer 1 before writing its Layer 2. No block failed,
so no Layer 2 text was written on top of a failing block.
