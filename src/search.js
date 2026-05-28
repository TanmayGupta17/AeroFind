import { airports, countryNames, places, regionNames } from "./data/airports.js";
import { compact, normalize, tokens } from "./normalize.js";

const airportsByCode = new Map(airports.map((airport) => [airport.iata, airport]));

const documents = [
  ...places.map(indexPlace),
  ...airports.map(indexAirport)
];

export function searchAirports(query, options = {}) {
  const limit = options.limit ?? 8;
  const normalizedQuery = normalize(query);
  const compactQuery = compact(query);
  const queryTokens = tokens(query);

  if (!normalizedQuery) return [];

  return documents
    .map((document) => scoreDocument(document, normalizedQuery, compactQuery, queryTokens))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || b.rankBoost - a.rankBoost || a.label.localeCompare(b.label))
    .slice(0, limit)
    .map(toPublicResult);
}

export function naiveSubstringSearch(query, options = {}) {
  const limit = options.limit ?? 8;
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return airports
    .filter((airport) => normalize(`${airport.iata} ${airport.name} ${airport.city}`).includes(normalizedQuery))
    .slice(0, limit)
    .map((airport) => toPublicResult(indexAirport(airport)));
}

function indexAirport(airport) {
  const regionName = regionNames[airport.region] ?? airport.region;
  const countryName = countryNames[airport.country] ?? airport.country;
  const weightedFields = [
    field("code", airport.iata, 130),
    field("name", airport.name, 85),
    field("city", airport.city, 95),
    field("region", regionName, 55),
    field("country", countryName, 42),
    ...airport.aliases.map((alias) => field("alias", alias, 100))
  ];

  return {
    type: "airport",
    key: airport.iata,
    label: `${airport.city} (${airport.iata})`,
    subtitle: `${airport.name}, ${countryName}`,
    airportCodes: [airport.iata],
    rankBoost: airport.rankBoost,
    serviceLevel: airport.serviceLevel,
    raw: airport,
    weightedFields
  };
}

function indexPlace(place) {
  const countryName = countryNames[place.country] ?? place.country;
  const airportLabels = place.airportCodes.map((code) => {
    const airport = airportsByCode.get(code);
    return airport ? `${airport.iata} ${airport.city} ${airport.name}` : code;
  });
  const weightedFields = [
    field("code", place.code, place.code ? 145 : 0),
    field("name", place.name, place.type === "region" || place.type === "tourism_region" ? 125 : 115),
    field("kind", place.kind, 35),
    field("country", countryName, 45),
    ...place.aliases.map((alias) => field("alias", alias, 122)),
    ...airportLabels.map((label) => field("served_airport", label, 30))
  ];

  return {
    type: place.type,
    key: place.id,
    code: place.code,
    label: place.code ? `${place.name} (${place.code})` : place.name,
    subtitle: `${place.kind}, ${countryName} - ${place.airportCodes.join(", ")}`,
    airportCodes: place.airportCodes,
    rankBoost: place.rankBoost,
    raw: place,
    weightedFields
  };
}

function field(kind, value, weight) {
  if (!value || weight <= 0) return null;
  const normalized = normalize(value);
  return {
    kind,
    value,
    normalized,
    compact: compact(value),
    tokens: tokens(value),
    weight
  };
}

function scoreDocument(document, normalizedQuery, compactQuery, queryTokens) {
  let best = { score: 0, reason: "no_match", matchedField: null };

  for (const candidate of document.weightedFields.filter(Boolean)) {
    const scored = scoreField(candidate, normalizedQuery, compactQuery, queryTokens, document);
    if (scored.score > best.score) {
      best = { ...scored, matchedField: candidate.kind };
    }
  }

  if (!best.score) return { ...document, score: 0, reason: best.reason };

  const servicePenalty = document.serviceLevel === "limited" ? 35 : 0;
  const exactPlaceBonus = document.type !== "airport" && best.reason.startsWith("exact") ? 28 : 0;
  const score = best.score + document.rankBoost * 0.35 + exactPlaceBonus - servicePenalty;

  return {
    ...document,
    score: Math.round(score),
    reason: best.reason,
    matchedField: best.matchedField
  };
}

function scoreField(candidate, normalizedQuery, compactQuery, queryTokens, document) {
  const isCode = candidate.kind === "code";
  if (isCode && candidate.normalized === normalizedQuery) {
    return { score: candidate.weight + 130, reason: document.type === "airport" ? "exact_iata_code" : "exact_city_code" };
  }

  if (candidate.normalized === normalizedQuery || candidate.compact === compactQuery) {
    return { score: candidate.weight + 85, reason: "exact_alias_or_name" };
  }

  if (document.type !== "airport" && !isCode && candidate.tokens[0] === normalizedQuery && normalizedQuery.length >= 3) {
    return { score: candidate.weight + 90, reason: "ambiguous_place_match" };
  }

  if (!isCode && candidate.normalized.startsWith(normalizedQuery) && normalizedQuery.length >= 3) {
    return { score: candidate.weight + 42, reason: "prefix_match" };
  }

  if (!isCode && allTokensPresent(queryTokens, candidate.tokens)) {
    return { score: candidate.weight + 30, reason: "token_match" };
  }

  const distanceTarget = bestFuzzyTarget(candidate);
  if (!isCode && normalizedQuery.length >= 4 && distanceTarget) {
    const distance = levenshtein(normalizedQuery, distanceTarget);
    const allowed = normalizedQuery.length <= 6 ? 1 : 2;
    if (distance <= allowed) {
      return { score: candidate.weight + 16 - distance * 5, reason: "typo_tolerant_match" };
    }
  }

  return { score: 0, reason: "no_match" };
}

function allTokensPresent(queryTokens, candidateTokens) {
  if (!queryTokens.length) return false;
  return queryTokens.every((queryToken) =>
    candidateTokens.some((candidateToken) => candidateToken === queryToken || candidateToken.startsWith(queryToken))
  );
}

function bestFuzzyTarget(candidate) {
  if (candidate.tokens.length <= 1) return candidate.normalized;
  return candidate.tokens.reduce((best, token) => (token.length > best.length ? token : best), "");
}

function toPublicResult(document) {
  return {
    type: document.type,
    code: document.code ?? document.key,
    label: document.label,
    subtitle: document.subtitle,
    airportCodes: document.airportCodes,
    score: document.score,
    reason: document.reason,
    matchedField: document.matchedField
  };
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = Array.from({ length: b.length + 1 }, () => 0);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }
    previous.splice(0, previous.length, ...current);
  }

  return previous[b.length];
}
