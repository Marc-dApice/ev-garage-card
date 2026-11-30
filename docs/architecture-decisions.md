# Architecture decision log

## ADR-001 — Lit with locally bundled SVG/CSS

**Status:** accepted, 2026-11-30

Use Lit, TypeScript and inline original SVG/CSS. This keeps live elements addressable, responsive and bundled without external requests.

## ADR-002 — Normalized profile coordinates

**Status:** accepted, 2026-11-30

Vehicle and charger profiles express attachment and overlay points from 0 to 1. Renderers translate them into the current SVG view box, allowing custom assets without core manufacturer logic.

## ADR-003 — Incremental-load accounting attribution

**Status:** accepted, 2026-11-30

Solar serves non-EV load first; battery discharge and grid import are then allocated to the measured EV load, followed by remaining solar. Excess measured imports are allocated proportionally and any shortfall remains unattributed. This is an accounting estimate, not physical energy tracing.

## ADR-004 — Original stylized vehicle artwork for Stage 1

**Status:** superseded for the default vehicle profile, 2026-12-01

Use original SVG shapes inspired by the approved composition rather than manufacturer imagery. A profile can later point to a user-supplied local image. Brand marks are not reproduced.

The owner subsequently chose the photorealistic reference treatment for the default profile. Embed a transparent raster cutout derived from that reference. Keep the SVG artwork for the generic profile and draw the charging port, cable and telemetry independently.

## ADR-005 — Licence remains gated

**Status:** pending owner decision, 2026-11-30

The brief proposes MIT subject to owner approval. The package remains `UNLICENSED` and no `LICENSE` file is added until approval.
