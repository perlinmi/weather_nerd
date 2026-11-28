# Tasks

## 1. Frontend Setup and Runtime

- [x] 1.1 Scaffold a Next.js App Router application with React under `frontend/`, including reproducible package installation and lint, test, and production-build scripts; verify a clean install, lint, test, and production build succeed.
- [x] 1.2 Add a frontend container and Docker Compose service configured with a server-side `WEATHER_API_BASE_URL`, preserve public access to the existing weather API, and document frontend/API URLs and startup configuration in the README; verify `docker compose config` and the frontend image build succeed.

## 2. Backend-for-Frontend Integration

- [x] 2.1 Implement a server-only weather API client that reads its base URL from the environment, forwards only the incoming browser `User-Agent` for forecast requests, and exposes upstream failures as explicit errors; add tests using the Node built-in test runner and mocked fetch responses, and verify no test calls external services.

## 3. City Browsing

- [x] 3.1 Build the ranked city-list screen using the catalogue API and add client-side search by city and country with an empty-results state; add tests for rank preservation, city/country matching, and no matches, and verify the frontend test suite passes.

## 4. City Forecast

- [x] 4.1 Build the selected-city screen using the forecast API, showing the returned daily data, available rain probabilities, fetch metadata, and stale indicator; handle denied and failed requests as unavailable states, add tests for optional rain, stale data, and errors, and verify the frontend test suite passes.

## 5. Integration Verification

- [x] 5.1 Run the frontend test, lint, and production-build scripts, `docker compose config`, `docker compose build`, `./mvnw verify` with Java 25, and `openspec validate city-weather-web-frontend --strict`; verify all commands pass without tests calling real external APIs.
