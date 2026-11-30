# Development progress register

## Stage 0 — Project establishment

**Status:** complete with recorded limitations, 2026-11-30

- Local workspace was empty; a new isolated Git repository was established here.
- Connected GitHub identity verified as `Marc-dApice`.
- `Marc-dApice/ev-garage-card` returned not found; no remote was created.
- Current official Home Assistant custom-card and HACS Dashboard requirements were reviewed.
- Architecture, schema direction, test strategy, traceability and decisions were recorded.
- Release strategy: reproducible ESM bundle in `dist/ev-garage-card.js`, GitHub release asset, HACS custom repository first, default-catalogue submission only after release acceptance.
- Milestone commit: `57dee7c` (`chore: establish project architecture and quality gates`).

## Stage 1 — Visual prototype

**Status:** implementation complete; awaiting owner visual acceptance

- Production custom element, original SVG/CSS scene, profiles, SOC, cables, sources and metrics implemented.
- Standalone interactive simulator implemented with synthetic telemetry.
- The generated demo opens as a single offline HTML file. Playwright exercises its controls from disk.
- Unit and browser tests implemented; results are recorded in the stage handoff.
- Desktop and mobile screenshots produced in `docs/screenshots`.
- Material deviations from the approved reference recorded in `docs/visual-comparison.md`.
- Milestone commit: `2a03c16` (`feat: add stage 1 EV garage visual prototype`).

## Local verification evidence

- `npm run check`: passed formatting, ESLint, strict TypeScript, 20 unit tests and both production builds.
- `npm run test:browser` passed 11 Chromium desktop and mobile tests, including both offline preview checks. The mobile-only assertion was skipped on desktop. No browser console errors were reported.
- `npm audit --audit-level=high`: 0 vulnerabilities.
- Targeted secret-pattern scan: no matches.
- Production ESM bundle: 54.54 kB, 16.55 kB gzip (local build; generated output is ignored until release packaging).

## Gate

Do not begin Stage 2 until the owner accepts the Stage 1 visual direction or provides revision notes.
