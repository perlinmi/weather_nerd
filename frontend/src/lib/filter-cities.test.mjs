import assert from "node:assert/strict";
import { test } from "node:test";
import { filterCities } from "./filter-cities.mjs";

const cities = [
  { cityId: "oslo", city: "Oslo", country: "Norway", rank: 1 },
  { cityId: "milan", city: "Milan", country: "Italy", rank: 2 },
  { cityId: "rome", city: "Rome", country: "Italy", rank: 3 },
];

test("keeps catalogue rank order for an empty search", () => {
  assert.deepEqual(filterCities(cities, "  ").map((city) => city.cityId), [
    "oslo",
    "milan",
    "rome",
  ]);
});

test("filters by city name case-insensitively without changing rank order", () => {
  assert.deepEqual(filterCities(cities, "MI").map((city) => city.cityId), ["milan"]);
});

test("filters by country and preserves matching cities' relative order", () => {
  assert.deepEqual(filterCities(cities, "italy").map((city) => city.cityId), [
    "milan",
    "rome",
  ]);
});

test("returns no cities when the search has no matches", () => {
  assert.deepEqual(filterCities(cities, "Lisbon"), []);
});
