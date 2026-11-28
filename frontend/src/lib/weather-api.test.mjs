import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fetchCityCatalogue,
  fetchCityForecast,
  WeatherApiError,
} from "./weather-api.mjs";

test("fetches the city catalogue without forwarding browser headers", async () => {
  let request;
  const catalogue = await fetchCityCatalogue({
    baseUrl: "http://weather:8080",
    fetchImpl: async (url, options) => {
      request = { url: String(url), options };
      return Response.json({ cities: [] });
    },
  });

  assert.deepEqual(catalogue.cities, []);
  assert.equal(request.url, "http://weather:8080/weather/cities");
  assert.deepEqual([...request.options.headers.entries()], [["accept", "application/json"]]);
  assert.equal(request.options.cache, "no-store");
});

test("forwards only the original User-Agent to forecast requests", async () => {
  let request;
  await fetchCityForecast("new city", "Original Browser/1.0", {
    baseUrl: "http://weather:8080/",
    fetchImpl: async (url, options) => {
      request = { url: String(url), options };
      return Response.json({ cityId: "new-city" });
    },
  });

  assert.equal(request.url, "http://weather:8080/weather/forecast/new%20city");
  assert.deepEqual([...request.options.headers.entries()], [
    ["accept", "application/json"],
    ["user-agent", "Original Browser/1.0"],
  ]);
});

test("reports an upstream error status without treating the body as forecast data", async () => {
  await assert.rejects(
    fetchCityForecast("berlin", "Safari/1.0", {
      baseUrl: "http://weather:8080",
      fetchImpl: async () => new Response("denied", { status: 403 }),
    }),
    (error) => {
      assert.ok(error instanceof WeatherApiError);
      assert.equal(error.status, 403);
      assert.match(error.message, /HTTP 403/);
      return true;
    },
  );
});

test("reports network failures explicitly", async () => {
  await assert.rejects(
    fetchCityCatalogue({
      baseUrl: "http://weather:8080",
      fetchImpl: async () => {
        throw new Error("connection details");
      },
    }),
    (error) => {
      assert.ok(error instanceof WeatherApiError);
      assert.match(error.message, /could not be reached/);
      assert.doesNotMatch(error.message, /connection details/);
      return true;
    },
  );
});

test("rejects a missing API base URL", async () => {
  let called = false;
  await assert.rejects(
    fetchCityCatalogue({
      baseUrl: null,
      fetchImpl: async () => {
        called = true;
        return Response.json({});
      },
    }),
    /WEATHER_API_BASE_URL is not configured/,
  );
  assert.equal(called, false);
});

test("rejects malformed city catalogue data", async () => {
  await assert.rejects(
    fetchCityCatalogue({
      baseUrl: "http://weather:8080",
      fetchImpl: async () => Response.json({ cities: "not-an-array" }),
    }),
    /invalid city catalogue/,
  );
});
