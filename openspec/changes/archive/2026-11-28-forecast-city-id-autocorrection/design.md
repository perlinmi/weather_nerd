# Design

## Context

See `proposal.md` for the motivation and `specs/forecast/spec.md` for the behavior contract. Forecast lookup currently requires an exact city ID; the catalogue has 95 canonical lowercase IDs. Unknown IDs are rejected before permission and provider calls.

## Goals / Non-Goals

**Goals:**

- Resolve case variants and a single insertion, deletion, or substitution without guessing between cities.
- Keep authorization and forecast retrieval on the existing flow after a city is resolved.
- Make the requested and canonical city IDs visible to API clients.

**Non-Goals:**

- Fuzzy-match display names, country names, or free-form text; matching applies only to catalogue city IDs.
- Change nearby-city lookup or the permissions policy.
- Treat adjacent-character transpositions as a one-edit match.

## Decisions

### Normalize case before typo matching

First perform a case-insensitive exact lookup of the requested ID. Only if it fails, compare the normalized requested ID against catalogue IDs for typo matching. This makes case-only variations unambiguous and avoids treating case differences as typos.

### Use standard Levenshtein distance

Use Apache Commons Text's `LevenshteinDistance` to compare the normalized requested ID against catalogue IDs. Resolve automatically only when exactly one catalogue ID has distance one. Standard Levenshtein distance counts an adjacent-character transposition as two edits, so a transposition alone is not corrected. If none or more than one IDs qualify, retain the 404 behavior.

This is preferable to always selecting the nearest ID, which can return a plausible but unintended city's forecast. The catalogue is small, so comparing against all IDs does not require an index.

### Preserve the existing permission and forecast flow

Resolve the ID before permission checking, as catalogue lookup already precedes the permission check. Once a city is resolved, use the existing `forecast` permission check and retrieve that city's forecast. A failed or ambiguous resolution must not call permissions or the provider.

### Return both requested and canonical IDs

Add `requestedCityId` and `cityId` to every successful forecast response. The first echoes the path value and the second is the canonical ID from the catalogue. Keeping both fields present for every successful response gives clients a stable response shape and makes automatic resolution observable.

## Risks / Trade-offs

- **A distance-one correction can still select a city the caller did not intend** -> Require a unique candidate, return both IDs, and leave all ambiguous or more distant inputs as 404.
- **Adjacent transpositions that previously corrected now return 404** -> This is an intentional consequence of standard Levenshtein distance; document and test the behavior.
- **The success response gains fields and some previously failing requests become successful** -> Treat this as an intentional additive API behavior change; verify clients tolerate additional JSON fields.

## Migration Plan

No data migration is required. Add Apache Commons Text as a weather-module dependency and deploy the behavior and response additions together. To roll back, restore exact case-sensitive lookup and remove the added response fields; existing forecast consumers can continue reading their current fields.
