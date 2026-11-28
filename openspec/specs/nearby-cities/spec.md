# Nearby Cities

## Purpose

Describe the nearby-city endpoint and how it includes forecasts for matching cities.

## Requirements

### Requirement: Authorize nearby-city requests

The weather service MUST check permission for the `nearby` endpoint before searching for nearby cities.

#### Scenario: Nearby permission is granted

- **WHEN** a caller requests `GET /weather/nearby/{cityId}` for a supported city and permission is granted
- **THEN** the permission check includes endpoint `nearby` and the caller's original User-Agent

#### Scenario: Nearby permission is denied

- **WHEN** permission for a supported city's nearby-city request is denied
- **THEN** the weather service returns HTTP 403 with RFC 7807 problem details
- **AND** it does not request forecasts from the provider

#### Scenario: Permissions service is unavailable

- **WHEN** the weather service cannot obtain a permission decision
- **THEN** it returns HTTP 503 with RFC 7807 problem details
- **AND** it does not request forecasts from the provider

#### Scenario: Nearby origin city ID is unknown

- **WHEN** a caller requests nearby cities for a city ID that does not match a catalogue ID, ignoring letter case
- **THEN** the service returns HTTP 404 with RFC 7807 problem details before checking permission or calling the provider

### Requirement: Return nearby catalogue cities in distance order

For an authorized request, the weather service MUST include other catalogue cities no more than 200 kilometers from the origin, excluding the origin itself.

#### Scenario: Nearby cities are found

- **WHEN** one or more catalogue cities are within 200 kilometers of the origin
- **THEN** the response returns HTTP 200 with the canonical origin city ID and matching cities ordered by ascending distance
- **AND** each nearby-city entry includes its city ID, city and country names, and distance rounded to one decimal place
- **AND** equal-distance entries are ordered by city ID

#### Scenario: A city is exactly 200 kilometers away

- **WHEN** a catalogue city is exactly 200 kilometers from the origin
- **THEN** that city is included in the response

#### Scenario: No nearby cities are found

- **WHEN** no other catalogue city is within 200 kilometers of the origin
- **THEN** the service returns HTTP 200 with an empty `nearbyCities` array

### Requirement: Include available forecasts for nearby cities

The weather service MUST attempt to include a forecast for each returned nearby city.

#### Scenario: Nearby-city forecast is available

- **WHEN** a forecast is available for a nearby city
- **THEN** that city's entry includes the forecast

#### Scenario: Nearby-city forecast is unavailable

- **WHEN** a nearby city's forecast cannot be retrieved and no stale forecast is available
- **THEN** that city remains in the response with its distance and identity fields
- **AND** its entry omits the `forecast` property without failing the overall nearby-city request

