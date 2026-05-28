# Recorded Walkthrough Script

Target length: 10-15 minutes.

1. Problem framing
   - Search is not "airport substring match"; users search for places, regions, aliases, codes, and scripts.
   - The prototype optimizes for the failure classes in the brief, not global completeness.

2. Architecture tour
   - `src/data/airports.js`: curated post-ingestion data shape.
   - `src/search.js`: mixed airport/place index, scoring, exact-code handling, typo tolerance, service demotion.
   - `src/server.js`: minimal API and demo UI.

3. Live demo
   - Run `npm test`, then `npm run eval`.
   - Start `npm start` and open `http://localhost:3000`.
   - Search: `Hawaii`, `Ontario`, `Bali`, `Florida`, `Manama`, `TUL`, `Brussels`, `Londn`, `LON`, `London`, `東京`, `北京`, `서울`, `دﺑﻲ`, `Sao Paulo`, `São Paulo`, `Roma`, `München`.
   - Call out the `reason` field so reviewers can see why a result won.

4. Judgment calls
   - Built custom scoring for transparency; would consider Algolia/Meilisearch once the entity model and eval set are mature.
   - Faked full ingestion, but not the search architecture.
   - Used LLMs offline for requirement extraction and failure classification, not as a runtime oracle.

5. What I would change with a week
   - Full OurAirports ingest plus region join.
   - CLDR/Wikidata multilingual aliases.
   - Analytics loop from zero-result searches and result selections.
   - Larger golden eval set and replay of production query logs.
