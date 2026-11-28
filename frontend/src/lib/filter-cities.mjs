/**
 * @typedef {import("./weather-types").City} City
 */

/**
 * @param {City[]} cities
 * @param {string} query
 * @returns {City[]}
 */
export function filterCities(cities, query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) {
    return cities;
  }

  return cities.filter((city) =>
    `${city.city} ${city.country}`.toLocaleLowerCase().includes(normalizedQuery),
  );
}
