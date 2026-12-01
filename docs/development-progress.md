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

**Status:** complete. The owner accepted the reference-car visual revision.

- Production custom element, original SVG/CSS scene, profiles, SOC, cables, sources and metrics implemented.
- Standalone interactive simulator implemented with synthetic telemetry.
- The generated demo opens as a single offline HTML file. Playwright exercises its controls from disk.
- Unit and browser tests implemented; results are recorded in the stage handoff.
- Desktop and mobile screenshots produced in `docs/screenshots`.
- Material deviations from the approved reference recorded in `docs/visual-comparison.md`.
- Milestone commit: `2a03c16` (`feat: add stage 1 EV garage visual prototype`).
- The owner authorized publishing the Stage 1 preview on GitHub so it can be downloaded as a HACS custom Dashboard repository. The default branch includes the generated card bundle.
- The owner requested restoring the reference car's photorealistic appearance. The visual revision embeds a transparent cutout in the default vehicle profile and retains separate charging graphics and status overlays.

## Local verification evidence

- `npm run check`: passed formatting, ESLint, strict TypeScript, 20 unit tests and both production builds.
- `npm run test:browser` passed 13 Chromium desktop and mobile tests, including the offline preview and a standalone smoke test of the built HACS resource. The mobile-only assertion was skipped on desktop. No browser console errors were reported.
- `npm audit --audit-level=high`: 0 vulnerabilities.
- Targeted secret-pattern scan: no matches.
- The Stage 1 preview tracks the built `dist/ev-garage-card.js` so HACS can download it from the default branch.

## Stage 2 — Dynamic entity integration

- The local build uses Home Assistant state updates for individually configured readings. Sample telemetry is assigned by the standalone simulator.
- Availability, location, entity attributes, configurable state handling, power attribution and pulse timing are implemented. The visual editor supports entity and attribute selection.
- The browser regression exercises the bundled card, including dynamic SOC updates while the plug and power sensors are missing.
- `npm run check` passed formatting, lint, type checking, 34 unit tests and both production builds. `npm run test:browser` passed 15 tests across desktop and mobile Chromium, with the mobile-only assertion skipped on desktop.
- Home Assistant development standards revision: `5faed7071591717ad4d2f2be0f66c9c3aeb7682b`.
- The Stage 3 pilot verifies the bundle against the owner's actual Home Assistant frontend and sensors.
- The owner authorized pushing the Stage 2 bundle to the default branch for the HACS pilot.
