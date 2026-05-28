import { naiveSubstringSearch, searchAirports } from "./search.js";

const cases = [
  { query: "Hawaii", expectedTopIncludes: ["HNL", "OGG", "KOA", "LIH"], note: "state/region expands to commercial airports" },
  { query: "Ontario", expectedTopIncludes: ["YYZ"], forbiddenTopIncludes: ["ONT"], note: "Canadian province beats Ontario, California airport" },
  { query: "Bali", expectedTopIncludes: ["DPS"], forbiddenTopIncludes: ["BPN"], note: "tourism alias beats Balikpapan fuzzy temptation" },
  { query: "Florida", expectedTopIncludes: ["MIA", "MCO"], forbiddenTopIncludes: ["LSC"], note: "US state beats La Florida airport-name collision" },
  { query: "Manama", expectedTopIncludes: ["BAH"], note: "served city maps to airport" },
  { query: "Bengaluru", expectedTopIncludes: ["BLR"], note: "modern city name alias" },
  { query: "TUL", expectedTopIncludes: ["TUL"], note: "IATA exact lookup" },
  { query: "CTA", expectedTopIncludes: ["CTA"], note: "IATA exact lookup" },
  { query: "Brussels", expectedTopIncludes: ["BRU"], note: "friendly city beats raw municipality-only dependence" },
  { query: "Londn", expectedTopIncludes: ["LHR", "LGW"], note: "bounded typo tolerance" },
  { query: "LON", expectedType: "city", expectedTopIncludes: ["LHR", "LGW", "STN", "LCY", "LTN"], note: "multi-airport city code" },
  { query: "London", expectedType: "city", expectedTopIncludes: ["LHR"], note: "disambiguates UK first, still returns other Londons below" },
  { query: "東京", expectedTopIncludes: ["HND", "NRT"], note: "Japanese script" },
  { query: "北京", expectedTopIncludes: ["PEK", "PKX"], note: "Chinese script" },
  { query: "서울", expectedTopIncludes: ["ICN", "GMP"], note: "Korean script" },
  { query: "دﺑﻲ", expectedTopIncludes: ["DXB"], note: "Arabic presentation form normalized" },
  { query: "Sao Paulo", expectedTopIncludes: ["GRU", "CGH"], note: "accent-insensitive" },
  { query: "São Paulo", expectedTopIncludes: ["GRU", "CGH"], note: "accented spelling" },
  { query: "Roma", expectedTopIncludes: ["FCO"], note: "endonym to exonym" },
  { query: "München", expectedTopIncludes: ["MUC"], note: "diacritic endonym" }
];

let passed = 0;

for (const testCase of cases) {
  const smart = searchAirports(testCase.query, { limit: 5 });
  const naive = naiveSubstringSearch(testCase.query, { limit: 5 });
  const top = smart[0];
  const topCodes = new Set(top?.airportCodes ?? []);
  const expectedOk = (testCase.expectedTopIncludes ?? []).every((code) => topCodes.has(code));
  const forbiddenOk = (testCase.forbiddenTopIncludes ?? []).every((code) => !topCodes.has(code));
  const typeOk = !testCase.expectedType || top?.type === testCase.expectedType;
  const ok = expectedOk && forbiddenOk && typeOk;
  if (ok) passed += 1;

  const status = ok ? "PASS" : "FAIL";
  const naiveLabel = naive[0] ? `${naive[0].label} [${naive[0].airportCodes.join(",")}]` : "none";
  const smartLabel = top ? `${top.label} [${top.airportCodes.join(",")}]` : "none";
  console.log(`${status} ${testCase.query.padEnd(12)} smart=${smartLabel.padEnd(54)} naive=${naiveLabel} :: ${testCase.note}`);
}

console.log(`\n${passed}/${cases.length} eval cases passed.`);
process.exitCode = passed === cases.length ? 0 : 1;
