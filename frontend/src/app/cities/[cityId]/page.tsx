import Link from "next/link";
import { headers } from "next/headers";
import SiteHeader from "@/components/SiteHeader";
import { fetchCityForecast, WeatherApiError } from "@/lib/weather-api.mjs";
import {
  forecastUnavailableMessage,
  getForecastViewModel,
} from "@/lib/forecast-view.mjs";

export const dynamic = "force-dynamic";

type CityForecastPageProps = {
  params: Promise<{ cityId: string }>;
};

function formatForecastDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function formatFetchedAt(date: string) {
  return `${new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(date))} UTC`;
}

export default async function CityForecastPage({ params }: CityForecastPageProps) {
  const { cityId } = await params;
  const requestHeaders = await headers();

  let forecast;
  try {
    forecast = await fetchCityForecast(cityId, requestHeaders.get("user-agent"));
  } catch (error) {
    const message = forecastUnavailableMessage(error);
    const status = error instanceof WeatherApiError ? error.status : undefined;

    return (
      <main className="page-shell">
        <SiteHeader />
        <section className="forecast-error" role="alert">
          <span className="weather-symbol" aria-hidden="true">
            ☁
          </span>
          <p className="eyebrow">Forecast unavailable</p>
          <h1>We can&apos;t read the sky just yet.</h1>
          <p>{message}</p>
          {status && <p className="error-code">Weather service response: HTTP {status}</p>}
          <Link className="back-link back-link-button" href="/">
            <span aria-hidden="true">←</span> Back to all cities
          </Link>
        </section>
        <footer className="site-footer">
          <span>Made for curious skies.</span>
          <span>Forecasts in local city time</span>
        </footer>
      </main>
    );
  }

  const view = getForecastViewModel(forecast);

  return (
    <main className="page-shell">
      <SiteHeader />
      <Link className="back-link" href="/">
        <span aria-hidden="true">←</span> All cities
      </Link>

      <section className="forecast-hero">
        <div className="forecast-title">
          <p className="eyebrow">Your city forecast</p>
          <h1>{forecast.city}</h1>
          <p className="forecast-location">{forecast.country}</p>
        </div>
        <div className="forecast-place">
          <span className="place-sun" aria-hidden="true">
            ☼
          </span>
          <span>{forecast.timezone}</span>
        </div>
        {view.isStale && (
          <p className="stale-notice" role="status">
            <span aria-hidden="true">↻</span>
            Showing a saved forecast while fresh data is unavailable.
          </p>
        )}
      </section>

      <section className="forecast-section" aria-labelledby="outlook-heading">
        <div className="forecast-section-heading">
          <div>
            <p className="eyebrow">The days ahead</p>
            <h2 id="outlook-heading">Three-day outlook</h2>
          </div>
          <p className="forecast-updated">
            Updated <time dateTime={forecast.fetchedAt}>{formatFetchedAt(forecast.fetchedAt)}</time>
          </p>
        </div>

        <div className="forecast-grid">
          {view.days.map((day) => (
            <article className="forecast-day" key={day.date}>
              <p className="forecast-date">{formatForecastDate(day.date)}</p>
              <p className="forecast-summary">{day.summary}</p>
              <p className="temperature-range">
                <strong>{day.maximumTemperatureCelsius}°</strong>
                <span>{day.minimumTemperatureCelsius}°</span>
              </p>
              <div className="forecast-detail">
                <span>Wind</span>
                <strong>{day.windSpeedMetersPerSecond} m/s</strong>
              </div>
              {day.rainProbability !== undefined && (
                <div className="forecast-detail">
                  <span>Rain chance</span>
                  <strong>{day.rainProbability}%</strong>
                </div>
              )}
              <p className="weather-code">Weather code {day.weatherCode}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="forecast-source">
        <span className="source-indicator" />
        <span>Forecast source</span>
        <strong>{forecast.source}</strong>
      </section>

      <footer className="site-footer">
        <span>Made for curious skies.</span>
        <span>Forecasts in local city time</span>
      </footer>
    </main>
  );
}
