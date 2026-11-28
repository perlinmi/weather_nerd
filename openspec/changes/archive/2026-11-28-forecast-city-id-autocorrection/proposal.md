# Proposal

## Why

Callers can mistype a city ID and currently receive a 404 even when the intended catalogue city is obvious. Resolving clear typos makes forecast lookup more forgiving while avoiding guesses when the input is ambiguous.

## What Changes

- Resolve forecast city IDs case-insensitively before attempting typo correction.
- Automatically resolve a unique catalogue ID with Levenshtein distance one; adjacent-character swaps alone are not corrected. Keep returning 404 when no unique close match exists.
- Include both the requested city ID and the canonical resolved city ID in every successful forecast response.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `forecast`: Define case-insensitive lookup, bounded typo correction, ambiguous/no-match behavior, and resolved-ID response fields.

## Impact

- Changes forecast city resolution and successful response fields in the weather API.
- Affects city catalogue lookup and forecast endpoint tests.
- Add Apache Commons Text to provide Levenshtein distance calculation.
