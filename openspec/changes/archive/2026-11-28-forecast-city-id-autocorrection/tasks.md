# Tasks

## 1. Resolve City IDs

- [x] 1.1 Add Apache Commons Text to the weather module and use standard Levenshtein distance for unique distance-one city ID matching; add focused tests for case variants, insertions, deletions, substitutions, transpositions not matching, no match, and ambiguous matches, and verify those tests pass.
- [x] 1.2 Integrate city resolution into forecast requests; add HTTP tests proving resolved IDs use the normal permission and forecast flow, while unresolved, ambiguous, or transposition-only IDs return 404 without calling permissions or the provider, and verify the endpoint tests pass.

## 2. Report Resolved IDs

- [x] 2.1 Add `requestedCityId` and canonical `cityId` to successful forecast responses; add HTTP assertions for exact, case-normalized, and typo-corrected requests and verify the weather module tests pass.
- [x] 2.2 Update the README forecast response example to document both ID fields and verify the documented fields match the response contract.

## 3. Verify the Change

- [x] 3.1 Run `./mvnw verify` with Java 25 and `openspec validate forecast-city-id-autocorrection --strict`; verify both commands pass.

## Workflow follow-up

- Archive the change after all tasks pass and the implementation is reviewed.
