# Proposal

## Why

Weather Nerd currently exposes its city catalogue and forecasts only through HTTP APIs. A small web application will let people browse supported cities, find one quickly, and view its forecast without needing to call the API directly.

## What Changes

- Add a React and Next.js web application with a city-list screen and a selected-city forecast screen.
- Show cities in the catalogue's existing rank order and allow client-side filtering by city or country name.
- Show the existing three-day forecast response, including available rain probabilities and stale-data status.
- Use Next.js as a backend for frontend when calling the existing weather API, forwarding the browser's original `User-Agent` for forecast requests to preserve current permission behavior.
- Add the Next.js application to Docker Compose while keeping both the web application and Java weather API publicly reachable.

## Capabilities

### New Capabilities

- `city-weather-web`: Browse and search the supported city catalogue and view a selected city's forecast in a web interface.

### Modified Capabilities

None.

## Impact

- Adds a Next.js/React application and its package/build configuration.
- Adds a frontend service to Docker Compose and configures its connection to the weather API.
- Consumes the existing `GET /weather/cities` and `GET /weather/forecast/{cityId}` endpoints; no Java API contract changes are expected.
