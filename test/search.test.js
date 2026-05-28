import assert from "node:assert/strict";
import test from "node:test";
import { searchAirports } from "../src/search.js";

test("region searches expand to the right commercial airports", () => {
  assertTopIncludes("Hawaii", ["HNL", "OGG", "KOA", "LIH"]);
  assertTopIncludes("Florida", ["MIA", "MCO"]);
  assertDoesNotTopInclude("Florida", ["LSC"]);
});

test("tourism aliases do not over-fuzzy into unrelated cities", () => {
  assertTopIncludes("Bali", ["DPS"]);
  assertDoesNotTopInclude("Bali", ["BPN"]);
});

test("city and IATA asymmetries are covered both ways", () => {
  assertTopIncludes("Manama", ["BAH"]);
  assertTopIncludes("Bengaluru", ["BLR"]);
  assertTopIncludes("TUL", ["TUL"]);
  assertTopIncludes("CTA", ["CTA"]);
  assertTopIncludes("Brussels", ["BRU"]);
});

test("London is typo-tolerant and city-code aware", () => {
  assertTopIncludes("Londn", ["LHR", "LGW"]);
  const lon = searchAirports("LON")[0];
  assert.equal(lon.type, "city");
  assert.deepEqual(lon.airportCodes, ["LHR", "LGW", "STN", "LCY", "LTN"]);

  const london = searchAirports("London", { limit: 4 });
  assert.equal(london[0].label, "London (LON)");
  assert.ok(london.some((result) => result.label.includes("Ontario")));
  assert.ok(london.some((result) => result.label.includes("Kentucky")));
});

test("multilingual and accent handling", () => {
  assertTopIncludes("東京", ["HND", "NRT"]);
  assertTopIncludes("北京", ["PEK", "PKX"]);
  assertTopIncludes("서울", ["ICN", "GMP"]);
  assertTopIncludes("دﺑﻲ", ["DXB"]);
  assertTopIncludes("Sao Paulo", ["GRU", "CGH"]);
  assertTopIncludes("São Paulo", ["GRU", "CGH"]);
  assertTopIncludes("Roma", ["FCO"]);
  assertTopIncludes("München", ["MUC"]);
});

function assertTopIncludes(query, codes) {
  const top = searchAirports(query)[0];
  assert.ok(top, `expected a result for ${query}`);
  for (const code of codes) {
    assert.ok(top.airportCodes.includes(code), `${query}: expected top result to include ${code}; got ${JSON.stringify(top)}`);
  }
}

function assertDoesNotTopInclude(query, codes) {
  const top = searchAirports(query)[0];
  assert.ok(top, `expected a result for ${query}`);
  for (const code of codes) {
    assert.ok(!top.airportCodes.includes(code), `${query}: expected top result not to include ${code}; got ${JSON.stringify(top)}`);
  }
}
