# Translation work in progress

source.json holds the 851 English strings still needing translation (catalog 22139d432e).
<lang>_<chunk>.json are translations in the same order, 110 per chunk.

Done: chunks 0-5 for all 14 languages; chunk 6 (indices 660-769) for es, fr, pt.
Left: chunk 6 for vi, ht, tl, zh, ja, ko, ru, ar, hi, ur, bn; chunk 7 (770-850) for all 14.

Finish: write the remaining files, run `python3 merge.py` (adjust paths), then
`node scripts/check-translations.mjs --stamp`. Untranslated strings fall back to English until then.
