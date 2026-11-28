# City Catalogue

## Purpose

Describe the pinned catalogue of cities exposed by the weather service.

## Requirements

### Requirement: Serve the pinned city catalogue

The weather service MUST expose the catalogue through `GET /weather/cities` without requiring a caller User-Agent or permission check.

#### Scenario: List catalogue entries

- **WHEN** a caller requests `GET /weather/cities`
- **THEN** the service returns HTTP 200 with the catalogue source, snapshot retrieval date, and city entries
- **AND** each entry includes its city ID, city and country names, coordinates, timezone, rank, population, and population reference year
- **AND** entries are returned in rank order

#### Scenario: Catalogue does not call external services

- **WHEN** a caller requests `GET /weather/cities`
- **THEN** the response is served from the packaged snapshot without calling the permissions service or weather provider

### Requirement: Use a fixed catalogue snapshot

The service MUST load its city catalogue from the packaged snapshot and MUST NOT refresh it at runtime.

#### Scenario: Return the packaged EU city snapshot

- **WHEN** the catalogue is loaded
- **THEN** it contains the 95 entries in the packaged snapshot, with ranks starting at 1 in population order
- **AND** its source and snapshot retrieval date match the packaged snapshot metadata

