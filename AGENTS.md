# AGENTS.md

## Project
Monorepo with two Spring Boot services:
- `weather/`: fetches data from public Open-Meteo API and stores it.
- `permissions/`: internal permission servis who can all weather service
Active specifications and planned changes live in `openspec/`. `legacy-specs/`
contains historical Spec Kit artifacts for reference only; it is not the source
of truth for current behavior.

## Stack
- Java 25 only, Spring Boot 4.x, Maven (parent `pom.xml` with both modules)
- Tests: JUnit 5; prioritize HTTP end-to-end tests with WireMock stubs for
  outbound services. See `docs/testing.md`.
- Services talk to each other via RESTful API

## Commands
- Build and test everything: `./mvnw verify`
- weather service: `./mvnw -pl weather verify`
- permissions service: `./mvnw -pl permissions verify`
- Run locally: `docker compose up -d` then `./mvnw -pl service-a spring-boot:run`

## Workflow (spec-driven)
- `openspec/specs/` describes the current system behavior. `openspec/changes/`
  contains proposed behavior changes; `legacy-specs/` is historical reference
  only.
- Before implementing a feature or behavior change, create an OpenSpec change
  with `openspec new change <name>`. Complete its proposal, spec delta, and
  tasks; add a design when the implementation needs one. Review and validate
  the change before coding.
- Implement from `openspec/changes/<change>/tasks.md`, one task at a time, one
  commit per task. Keep implementation aligned with the approved change.
- If code and a baseline spec disagree, investigate before editing either.
  Correct the baseline only when evidence shows it inaccurately describes
  current behavior. Put desired behavior changes in an active change; do not
  rewrite the baseline to describe unimplemented behavior.
- Before writing tests, read `docs/testing.md` and derive tests from the
  change's acceptance criteria.
- After implementation, run relevant tests and validate the change. Archive
  only when its tasks are complete and behavior is verified; archiving updates
  the baseline specs.

## Code conventions
- Packages: `com.weathernerd.<service>.{api,service,repository,domain,config,exception}`.
- Remove package directories when their last source file is removed; do not
  leave empty packages.
- Put all application-defined exception classes in the service's dedicated
  `exception` package, never alongside controllers, clients, or services.
- Controllers stay thin and contain no business logic
- Constructor injection only
- Errors: `@RestControllerAdvice` returning RFC 7807 problem details.
- External HTTP calls use `RestClient` with timeouts, and always send a User-Agent.
- External service URLs, including endpoint paths, must be configured in
  `application.yml` and overridden through environment variables when needed;
  never hardcode them in Java.
- Other runtime settings use `application.yml` and environment variables,
  never hardcoded.

## Rules
- Never commit secrets. Keep them in `.env` (git-ignored) and document them in `.env.example`.
- Don't add dependencies without asking.
- Do not call real external APIs in tests.