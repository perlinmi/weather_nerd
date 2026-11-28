# Spec Delta

## Purpose

Let people browse the supported city catalogue and view a selected city's current multi-day weather forecast through a web interface.

## ADDED Requirements

### Requirement: Browse and search supported cities

The web application MUST show the supported cities in catalogue rank order and allow filtering by city or country name.

#### Scenario: Open the city list

- **WHEN** a visitor opens the city-list screen and the catalogue is available
- **THEN** the screen shows supported cities in catalogue rank order with each city's name and country

#### Scenario: Filter cities by name or country

- **WHEN** a visitor enters a search term matching a city or country name
- **THEN** the screen shows matching cities while preserving their relative catalogue rank order

#### Scenario: No cities match the search

- **WHEN** a visitor enters a search term that matches no city or country
- **THEN** the screen communicates that there are no matching cities

### Requirement: View a selected city's forecast

The web application MUST let a visitor select a listed city and view that city's forecast returned by the weather service.

#### Scenario: Forecast is available

- **WHEN** a visitor selects a city and the weather service returns a successful forecast
- **THEN** the screen identifies the city and country, shows its timezone, forecast source and fetch time, and displays the returned daily dates, temperature range, weather summary and code, and wind speed

#### Scenario: Rain probability is available

- **WHEN** a successful forecast response includes rain probabilities
- **THEN** the screen shows the probability for each corresponding forecast date

#### Scenario: Rain probability is omitted

- **WHEN** a successful forecast response omits rain probabilities
- **THEN** the screen remains usable and does not present missing rain data as a zero probability

#### Scenario: Forecast is stale

- **WHEN** a successful forecast response is marked stale
- **THEN** the screen indicates that the displayed forecast is stale

### Requirement: Communicate unavailable city or forecast data

The web application MUST distinguish an unavailable city catalogue or forecast from a successful result.

#### Scenario: City catalogue cannot be loaded

- **WHEN** the city catalogue request fails
- **THEN** the city-list screen communicates that the catalogue could not be loaded

#### Scenario: Forecast request is denied or fails

- **WHEN** the weather service denies the forecast request or returns an error
- **THEN** the forecast screen communicates that the forecast is unavailable and does not display the error response as forecast data
