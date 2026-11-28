# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Identify the requested and resolved forecast city

Every successful forecast response MUST include the requested path value as `requestedCityId` and the canonical catalogue ID as `cityId`.

#### Scenario: Requested ID already matches the canonical ID

- **WHEN** a successful forecast request uses the canonical city ID
- **THEN** `requestedCityId` and `cityId` both contain that ID

#### Scenario: Requested ID is case-normalized or typo-corrected

- **WHEN** a successful forecast request resolves a case-variant or a unique typo to a catalogue city
- **THEN** `requestedCityId` contains the original path value
- **AND** `cityId` contains the resolved city's canonical catalogue ID
