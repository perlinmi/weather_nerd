import CityBrowser from "@/components/CityBrowser";
import SiteHeader from "@/components/SiteHeader";
import { fetchCityCatalogue } from "@/lib/weather-api.mjs";

export const dynamic = "force-dynamic";

export default async function Home() {
  let catalogue;
  try {
    catalogue = await fetchCityCatalogue();
  } catch {
    catalogue = null;
  }

  return (
    <main className="page-shell">
      <SiteHeader />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Your weather, somewhere</p>
          <h1>
            Find your kind
            <br />
            of <em>sunshine.</em>
          </h1>
          <p className="hero-description">
            A thoughtful forecast for the cities that make you feel at home.
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-disc" />
          <div className="sun-halo" />
          <div className="hill hill-back" />
          <div className="hill hill-front" />
          <div className="hero-stamp">
            <span>EUROPE</span>
            <span>°C · M/S</span>
          </div>
        </div>
      </section>

      <div className="catalogue-caption">
        <span className="caption-dot" />
        <span>{catalogue ? `${catalogue.cities.length} handpicked European cities` : "Handpicked European cities"}</span>
        <span className="caption-rule" />
        <span className="caption-muted">Ranked by population</span>
      </div>

      {catalogue ? (
        <CityBrowser cities={catalogue.cities} />
      ) : (
        <section className="error-panel" role="alert">
          <p className="eyebrow">A small hiccup</p>
          <h2>City list unavailable</h2>
          <p>We couldn&apos;t load the city catalogue. Please try again in a moment.</p>
        </section>
      )}

      <footer className="site-footer">
        <span>Made for curious skies.</span>
        <span>Forecasts in local city time</span>
      </footer>
    </main>
  );
}
