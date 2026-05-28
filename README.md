# Fly Fairly Airport Search Prototype

Small, senior-style prototype for the Fly Fairly search take-home. It focuses on the hard parts called out in the brief: aliases, accents, region searches, multilingual input, IATA/city codes, typo tolerance, and ranking guardrails.

## Run

```bash
npm test
npm run eval
npm start
```

Then open `http://localhost:3000`.

API:

```bash
curl "http://localhost:3000/api/search?q=LON"
curl "http://localhost:3000/api/search?q=%E6%9D%B1%E4%BA%AC"
```

## What Is Real vs Prototype

Real:

- Query normalization: case folding, accent folding, punctuation cleanup, Unicode-aware matching.
- Mixed entity search: airports, multi-airport cities, regions/states, and tourism aliases.
- Ranking rules: exact code beats fuzzy, curated aliases beat edit-distance guesses, and regions/cities can outrank airport-name coincidences.
- Regression tests and an eval harness covering the production failure cases from the brief.

Prototype:

- The dataset is a curated slice, shaped like an ingestion output rather than a full global airport index.
- Commercial-service pruning is represented by explicit `serviceLevel` and `rankBoost` fields.
- Multilingual coverage is intentionally targeted: English, Chinese, Japanese, Korean, Arabic, plus Latin diacritics/endonyms.

## Files

- `src/search.js` - indexing, matching, scoring, and result shaping.
- `src/data/airports.js` - curated airport/place data and aliases.
- `src/eval.js` - executable search-quality checks.
- `test/search.test.js` - regression tests.
- `docs/approach-memo.md` - one-page assessment memo.
- `docs/walkthrough-script.md` - 10-15 minute recording outline.
