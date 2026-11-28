/** @typedef {import("./weather-types").CityCatalogue} CityCatalogue */
/** @typedef {import("./weather-types").WeatherForecast} WeatherForecast */

export class WeatherApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "WeatherApiError";
    this.status = status;
  }
}

function weatherApiUrl(path, baseUrl) {
  if (!baseUrl) {
    throw new WeatherApiError("WEATHER_API_BASE_URL is not configured.");
  }

  let url;
  try {
    url = new URL(path, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  } catch {
    throw new WeatherApiError("WEATHER_API_BASE_URL is invalid.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new WeatherApiError("WEATHER_API_BASE_URL must use HTTP or HTTPS.");
  }

  return url;
}

async function getJson(path, userAgent, options = {}) {
  const baseUrl = Object.hasOwn(options, "baseUrl")
    ? options.baseUrl
    : process.env.WEATHER_API_BASE_URL;
  const url = weatherApiUrl(path, baseUrl);
  const headers = new Headers({ Accept: "application/json" });
  if (userAgent) {
    headers.set("User-Agent", userAgent);
  }

  let response;
  try {
    response = await (options.fetchImpl ?? fetch)(url, {
      method: "GET",
      headers,
      cache: "no-store",
    });
  } catch {
    throw new WeatherApiError("The weather service could not be reached.");
  }

  if (!response.ok) {
    throw new WeatherApiError(
      `The weather service returned HTTP ${response.status}.`,
      response.status,
    );
  }

  try {
    return await response.json();
  } catch {
    throw new WeatherApiError("The weather service returned invalid JSON.");
  }
}

/**
 * @returns {Promise<CityCatalogue>}
 */
export async function fetchCityCatalogue(options) {
  const catalogue = await getJson("weather/cities", undefined, options);
  if (!catalogue || !Array.isArray(catalogue.cities)) {
    throw new WeatherApiError("The weather service returned an invalid city catalogue.");
  }
  return catalogue;
}

/**
 * @param {string} cityId
 * @param {string | null | undefined} userAgent
 * @param {{ baseUrl?: string | null, fetchImpl?: typeof fetch }} [options]
 * @returns {Promise<WeatherForecast>}
 */
export async function fetchCityForecast(cityId, userAgent, options) {
  return getJson(`weather/forecast/${encodeURIComponent(cityId)}`, userAgent, options);
}
