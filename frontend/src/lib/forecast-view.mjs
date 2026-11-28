/**
 * @typedef {import("./weather-types").WeatherForecast} WeatherForecast
 * @typedef {import("./weather-types").DailyForecast} DailyForecast
 * @typedef {import("./weather-types").RainForecastDay} RainForecastDay
 */

/**
 * @param {WeatherForecast} forecast
 * @returns {{ isStale: boolean, days: Array<DailyForecast & { rainProbability?: number }> }}
 */
export function getForecastViewModel(forecast) {
  const rainByDate = new Map(
    (forecast.rainForecast ?? []).map((rainDay) => [rainDay.date, rainDay.probability]),
  );

  return {
    isStale: forecast.stale,
    days: forecast.forecast.map((day) => ({
      ...day,
      rainProbability: rainByDate.get(day.date),
    })),
  };
}

/**
 * @param {unknown} error
 * @returns {string}
 */
export function forecastUnavailableMessage(error) {
  if (error && typeof error === "object" && "status" in error) {
    if (error.status === 403) {
      return "Forecast access is unavailable for this browser.";
    }
    if (error.status === 404) {
      return "We could not find that city. Return to the city list to choose a supported city.";
    }
  }

  return "We could not load this forecast right now. Please try again in a moment.";
}
