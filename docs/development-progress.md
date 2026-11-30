# Development progress register

## Stage 0 — Project establishment

**Status:** complete with recorded limitations, 2026-11-30

- Local workspace was empty; a new isolated Git repository was established here.
- Connected GitHub identity verified as `Marc-dApice`.
- `Marc-dApice/ev-garage-card` returned not found; no remote was created.
- Current official Home Assistant custom-card and HACS Dashboard requirements were reviewed.
- Architecture, schema direction, test strategy, traceability and decisions were recorded.
- Release strategy: reproducible ESM bundle in `dist/ev-garage-card.js`, GitHub release asset, HACS custom repository first, default-catalogue submission only after release acceptance.

## Stage 1 — Visual prototype

**Status:** implementation complete; awaiting owner visual acceptance

- Production custom element, original SVG/CSS scene, profiles, SOC, cables, sources and metrics implemented.
- Standalone interactive simulator implemented with synthetic telemetry.
- Unit and browser tests implemented; results are recorded in the stage handoff.
- Desktop and mobile screenshots produced in `docs/screenshots`.
- Material deviations from the approved reference recorded in `docs/visual-comparison.md`.

## Gate

Do not begin Stage 2 until the owner accepts the Stage 1 visual direction or provides revision notes.
