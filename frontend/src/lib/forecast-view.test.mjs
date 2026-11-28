import assert from "node:assert/strict";
import { test } from "node:test";
import {
  forecastUnavailableMessage,
  getForecastViewModel,
} from "./forecast-view.mjs";

const forecast = {
  cityId: "oslo",
  city: "Oslo",
  country: "Norway",
  timezone: "Europe/Oslo",
  source: "Weather provider",
  fetchedAt: "2026-11-28T12:00:00Z",
  stale: false,
  forecast: [
    { date: "2026-11-28", minimumTemperatureCelsius: 1, maximumTemperatureCelsius: 5 },
    { date: "2026-11-29", minimumTemperatureCelsius: 0, maximumTemperatureCelsius: 4 },
  ],
};

test("maps rain probability by forecast date and leaves omitted rain undefined", () => {
  const view = getForecastViewModel({
    ...forecast,
    rainForecast: [{ date: "2026-11-29", probability: 0 }],
  });

  assert.equal(view.days[0].rainProbability, undefined);
  assert.equal(view.days[1].rainProbability, 0);
});

test("retains the stale indicator for the forecast screen", () => {
  assert.equal(getForecastViewModel({ ...forecast, stale: true }).isStale, true);
});

test("provides a specific message for permission denial", () => {
  assert.match(forecastUnavailableMessage({ status: 403 }), /not permitted|unavailable/i);
});

test("provides a city-specific message for a missing city", () => {
  assert.match(forecastUnavailableMessage({ status: 404 }), /supported city/i);
});

test("provides a safe generic message for upstream failures", () => {
  assert.match(forecastUnavailableMessage(new Error("internal details")), /could not load/i);
  assert.doesNotMatch(
    forecastUnavailableMessage(new Error("internal details")),
    /internal details/,
  );
});
