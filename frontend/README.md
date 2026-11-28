# Weather Nerd frontend

The Next.js App Router application provides the city catalogue and selected-city
forecast screens. Its server-side backend-for-frontend calls the Java weather
API; the browser does not call the Java API directly.

## Local development

Use Node.js 24 or newer. From the repository root, install the locked
dependencies and start the frontend with the weather API running on port 8088:

```bash
npm --prefix frontend ci
WEATHER_API_BASE_URL=http://localhost:8088 npm --prefix frontend run dev
```

The frontend is available at [http://localhost:3000](http://localhost:3000).
`WEATHER_API_BASE_URL` is server-side configuration; Docker Compose sets it to
`http://weather:8080` for the internal Compose network.

Run checks from the repository root:

```bash
npm --prefix frontend test
npm --prefix frontend run lint
npm --prefix frontend run build
```

For the full Docker Compose setup and API details, see the repository
[README](../README.md).
