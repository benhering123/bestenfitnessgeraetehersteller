# write-right lint rounds (scripts/lint.py --lang de --profile blog)
Input: prose extracted from the MDX (headings, paragraphs, checklist, FAQ; figure captions excluded) by a scratch script.
- Round 1 (lint-1.json): 4 hard failures. banned phrase "zusätzlich"; landing sentences/fragments (6 figure captions in the input, 2 tokenizer splits after "B.V."); 24 three-item lists.
- Edits: removed "zusätzlich"; rephrased the two sentences ending after "B.V."; cut 7 discretionary lists (Händler oder Hersteller, Polster oder Seile, Boden oder Strom, Boden und Beleuchtung, Techniker oder Partner, FAQ source sentence, service source sentence); excluded captions from the lint input.
- Round 2 (lint-2.json): 1 hard failure left: rule of three, 17 lists, all factual (kept, see humanizer-pass.md).
- Final after humanizer (lint-final.json): 2217 words, Wiener Sachtextformel 9.2 (cap 9, rewrite above 11: reported, not mangled), longest sentence 25, 0 banned words/phrases/structures, 0 em dashes, rule of three 17 factual lists (same handling as the template post, which shipped with 23).
