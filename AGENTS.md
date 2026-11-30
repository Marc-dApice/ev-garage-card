# Engineering instructions

## Scope and gates

- Preserve the staged approval gates in `docs/development-progress.md`.
- Do not start Stage 2 until the Stage 1 visual prototype is accepted by the owner.
- Do not publish, change repository visibility or create releases without explicit owner approval at Stage 5.
- Keep the card read-only unless separate approval authorizes service calls.

## Architecture

- Keep manufacturer-specific metadata in profile modules, never in core entity or rendering logic.
- Use normalized 0–1 coordinates for asset attachment and overlay points.
- Keep energy attribution pure and independently tested.
- Resolve Home Assistant entity states and attributes through the entity layer planned for Stage 2.
- Bundle all production assets locally; do not add CDNs, telemetry or runtime network requests.

## Quality and privacy

- Use fictitious entities and synthetic test fixtures.
- Never commit credentials, private URLs, GPS coordinates or production Home Assistant configuration.
- Run formatting, lint, type checking, unit tests, browser tests and production builds before declaring a stage complete.
- Do not claim Home Assistant compatibility, HACS catalogue acceptance or visual parity without the corresponding evidence.
- Update the traceability, progress and known-issues documents with material changes.
