# Design

## Context

See `proposal.md` for the motivation and `specs/city-weather-web/spec.md` for the user-visible contract. The Java weather service already exposes a public city catalogue and per-city forecast endpoints. Forecast permission is based on the incoming browser `User-Agent`; forecasts are cached and provider quotas are enforced by the weather service.

The existing Docker Compose stack builds the Java services from the root `Dockerfile`. The frontend therefore needs its own Node build context while retaining the current Java image build.

## Goals / Non-Goals

**Goals:**

- Keep the browser-facing pages and weather API integration in one Next.js application.
- Preserve the current Java API contracts, permission behavior, forecast cache, and provider quota.
- Make local Compose networking work without preventing direct public access to the Java weather API.

**Non-Goals:**

- Replace or strengthen the existing User-Agent-based permission policy.
- Add authentication, user accounts, saved cities, or personalized preferences.
- Change forecast calculations, caching, catalogue data, or provider integrations.

## Decisions

### Use Next.js App Router as the UI and BFF

Create a separate `frontend/` Next.js application using React and the App Router. Render the city-list and selected-city forecast pages on the server, and keep the weather API client server-only. This gives the UI one place to handle API errors and configuration without making browser requests depend on Java API origins or CORS. The weather API remains independently public as requested; the UI itself obtains data through the Next.js server.

### Load the catalogue on the server and filter it in the browser

Fetch `GET /weather/cities` in the server-rendered city-list page, then provide the result to a small client-side search control. Filter by city and country names while retaining the catalogue's original order. This avoids adding a search endpoint for a fixed catalogue of 95 entries.

### Fetch each selected city's forecast through the BFF

Use the selected city ID to request `GET /weather/forecast/{cityId}` from the server-rendered detail page. Forward only the incoming browser `User-Agent` header on this request; the permissions service depends on it to preserve the existing Chrome/Safari forecast policy. Do not send a Node-generated User-Agent in its place.

Do not add an independent frontend forecast cache. Let the weather service remain the source of truth for its one-hour cache, stale-data fallback, and provider quota. Handle non-success responses as unavailable forecast states rather than rendering an error body as weather data.

### Connect the frontend to the weather service through Compose

Add a Node-based frontend image and Compose service, configured with a server-side `WEATHER_API_BASE_URL` pointing to `http://weather:8080` on the Compose network. Publish the Next.js host port while retaining the existing weather host port. Keep the permissions service internal as it is today.

## Risks / Trade-offs

- **The current User-Agent policy is not strong authentication and can be spoofed** -> Preserve it only for compatibility with the current API contract; do not describe it as an identity or security boundary.
- **The city page needs browser-side interaction for search** -> Keep catalogue loading and error handling server-side, with client-side code limited to filtering the already loaded list.
- **The Next.js server and Java API can disagree if base URLs are configured incorrectly** -> Require an explicit server-side base URL in Compose and document the setting for other environments.
- **Independent frontend caching could mask the backend's stale indicator or permission result** -> Avoid an additional forecast cache and use the weather service's existing behavior.

## Migration Plan

Add the frontend service alongside the two Java services; existing API consumers and the Java weather API's public host port remain unchanged. Set the frontend's API base URL through the environment. Rollback consists of stopping or removing the frontend service; no backend migration is required.
