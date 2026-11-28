# Permissions

## Purpose

Describe the permissions service API, browser classification, and endpoint access policy.

## Requirements

### Requirement: Decide permission for a weather endpoint

The permissions service MUST expose `POST /permissions/is_granted`, accepting an optional JSON body with an `endpoint` field and an optional caller `User-Agent` header.

#### Scenario: Permission is granted

- **WHEN** the caller's classified browser role is allowed for the requested endpoint
- **THEN** the service returns HTTP 200 with an empty response body

#### Scenario: Permission is denied

- **WHEN** the caller's role is not allowed for the requested endpoint
- **THEN** the service returns HTTP 403 with a JSON body containing `"error": "Permission denied"`

#### Scenario: Endpoint or User-Agent is missing or unknown

- **WHEN** the request has no endpoint, an unknown endpoint, or no User-Agent
- **THEN** the service denies the request with HTTP 403

### Requirement: Classify supported browser roles from User-Agent

The permissions service MUST classify a missing, blank, malformed, control-character-containing, or unrecognized User-Agent as `OTHER`.

#### Scenario: Chrome User-Agent

- **WHEN** a User-Agent contains a versioned Chrome token and no recognized alternate-browser token
- **THEN** it is classified as `CHROME`

#### Scenario: Safari User-Agent

- **WHEN** a User-Agent contains versioned `Version` and `Safari` tokens and no recognized alternate-browser token
- **THEN** it is classified as `SAFARI`

#### Scenario: Recognized alternate browser takes precedence

- **WHEN** a User-Agent contains a versioned token for Edge, Opera, Firefox, Samsung Browser, Vivaldi, or Yandex Browser
- **THEN** it is classified as `OTHER`, even if it also contains a Chrome or Safari token

#### Scenario: Other or malformed User-Agent

- **WHEN** a User-Agent has no recognized browser token or has a malformed token
- **THEN** it is classified as `OTHER`

### Requirement: Apply the endpoint access policy

The permissions service MUST allow Chrome and Safari roles for `forecast`, allow only Chrome for `nearby`, and deny all other role and endpoint combinations.

#### Scenario: Browser roles access forecast

- **WHEN** the endpoint is `forecast`
- **THEN** `CHROME` and `SAFARI` are granted and `OTHER` is denied

#### Scenario: Browser roles access nearby cities

- **WHEN** the endpoint is `nearby`
- **THEN** `CHROME` is granted and `SAFARI` and `OTHER` are denied

#### Scenario: Unknown endpoint

- **WHEN** the endpoint is not `forecast` or `nearby`
- **THEN** permission is denied for every browser role

