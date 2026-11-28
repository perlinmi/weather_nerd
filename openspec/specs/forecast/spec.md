# City Forecast

## Purpose

Describe forecast access, provider data handling, and forecast responses for supported cities.

## Requirements

### Requirement: Authorize forecast requests

The weather service MUST resolve a forecast city ID to a catalogue city before checking permission, and MUST check permission for the `forecast` endpoint before requesting forecast data.

#### Scenario: Forecast permission is granted

- **WHEN** a caller requests `GET /weather/forecast/{cityId}` for a supported city and permission is granted
- **THEN** the service may return that city's forecast
- **AND** the permission check includes endpoint `forecast` and the caller's original User-Agent

#### Scenario: Forecast permission is denied

- **WHEN** permission for a supported city's forecast is denied
- **THEN** the weather service returns HTTP 403 with RFC 7807 problem details
- **AND** it does not request forecast data from the provider

#### Scenario: Permissions service is unavailable

- **WHEN** the weather service cannot obtain a permission decision
- **THEN** it returns HTTP 503 with RFC 7807 problem details
- **AND** it does not request forecast data from the provider

#### Scenario: Forecast city ID is unknown

- **WHEN** a caller requests a city ID that has no unique catalogue match after case-insensitive lookup and Levenshtein-distance-one matching
- **THEN** the service returns HTTP 404 with RFC 7807 problem details before checking permission or calling the provider

#### Scenario: Forecast city ID has one clear typo match

- **WHEN** a caller requests a city ID with exactly one catalogue ID at Levenshtein distance one
- **THEN** the service resolves the request to that catalogue city and continues through the normal permission check and forecast flow

#### Scenario: Adjacent transposition alone is not corrected

- **WHEN** a caller requests a city ID that differs from a catalogue ID only by swapping two adjacent characters and has no other catalogue ID at Levenshtein distance one
- **THEN** the service returns HTTP 404 with RFC 7807 problem details before checking permission or calling the provider

### Requirement: Identify the requested and resolved forecast city

Every successful forecast response MUST include the requested path value as `requestedCityId` and the canonical catalogue ID as `cityId`.

#### Scenario: Requested ID already matches the canonical ID

- **WHEN** a successful forecast request uses the canonical city ID
- **THEN** `requestedCityId` and `cityId` both contain that ID

#### Scenario: Requested ID is case-normalized or typo-corrected

- **WHEN** a successful forecast request resolves a case-variant or a unique typo to a catalogue city
- **THEN** `requestedCityId` contains the original path value
- **AND** `cityId` contains the resolved city's canonical catalogue ID

### Requirement: Return a three-day city forecast

For an authorized supported city, the weather service MUST return forecast data for the current date and the next two dates in the city's timezone.

#### Scenario: Provider returns usable forecast data

- **WHEN** the provider returns valid data for the supported city
- **THEN** the service returns HTTP 200 with the city, country, timezone, source, fetch timestamp, stale indicator, and three daily forecast entries
- **AND** each daily entry contains its date, minimum and maximum temperature in Celsius, weather summary and code, and maximum wind speed in meters per second
- **AND** the dates are consecutive and based on the city's timezone

#### Scenario: Provider response is unavailable or unusable

- **WHEN** the provider request fails or its response cannot be used and no prior forecast is available
- **THEN** the service returns HTTP 502 with RFC 7807 problem details

#### Scenario: Provider request quota is exhausted

- **WHEN** the provider request quota is exhausted and no prior forecast is available
- **THEN** the service returns HTTP 429 with RFC 7807 problem details

### Requirement: Include rain probability only for eligible city names

The weather service MUST include the rain forecast only when the city name contains fewer than seven Unicode code points classified as letters.

#### Scenario: City name has fewer than seven letters

- **WHEN** an authorized forecast is returned for a city name with fewer than seven letters
- **THEN** the response includes a `rainForecast` array with one probability entry for each forecast date

#### Scenario: City name has seven or more letters

- **WHEN** an authorized forecast is returned for a city name with seven or more letters
- **THEN** the response omits the `rainForecast` property

### Requirement: Cache forecasts and serve stale data on refresh failure

The weather service MUST cache forecasts per city for up to one hour while the cached dates remain the current three dates in that city's timezone.

#### Scenario: Forecast is served from a fresh cache entry

- **WHEN** an authorized request is made while the city's cached forecast is unexpired and has the current three dates
- **THEN** the service returns the cached forecast with `stale` set to false without fetching a new provider forecast

#### Scenario: Forecast refresh fails with a prior cached value

- **WHEN** a forecast refresh fails while a prior forecast for that city is cached
- **THEN** the service returns the prior forecast with `stale` set to true

### Requirement: Limit provider request attempts

The weather service MUST allow at most 500 outbound forecast-provider request attempts per UTC day per running instance.

#### Scenario: Daily provider request limit is reached

- **WHEN** the instance has used its daily provider request allowance
- **THEN** further provider request attempts are rejected until the UTC date changes
- **AND** an authorized request with no usable cached forecast returns HTTP 429
