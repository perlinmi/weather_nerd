"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { filterCities } from "@/lib/filter-cities.mjs";
import type { City } from "@/lib/weather-types";

export default function CityBrowser({ cities }: { cities: City[] }) {
  const [query, setQuery] = useState("");
  const filteredCities = useMemo(() => filterCities(cities, query), [cities, query]);

  return (
    <section className="city-browser" aria-labelledby="city-list-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The city guide</p>
          <h2 id="city-list-heading">Choose your city</h2>
        </div>
        <p className="result-count">
          {filteredCities.length} {filteredCities.length === 1 ? "city" : "cities"}
        </p>
      </div>

      <label className="search-field">
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
        <span className="visually-hidden">Search cities or countries</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a city or country"
          autoComplete="off"
        />
        {query && (
          <button
            className="clear-search"
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </label>

      {filteredCities.length > 0 ? (
        <ol className="city-list">
          {filteredCities.map((city) => (
            <li key={city.cityId}>
              <Link className="city-link" href={`/cities/${encodeURIComponent(city.cityId)}`}>
                <span className="city-rank">{String(city.rank).padStart(2, "0")}</span>
                <span className="city-copy">
                  <span className="city-name">{city.city}</span>
                  <span className="city-country">{city.country}</span>
                </span>
                <span className="city-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="empty-state" role="status">
          <span className="empty-mark" aria-hidden="true">
            ?
          </span>
          <h3>No cities found</h3>
          <p>Try another city or country name.</p>
        </div>
      )}
    </section>
  );
}
