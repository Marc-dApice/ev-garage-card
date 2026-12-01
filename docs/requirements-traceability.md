# Requirements traceability

Status: **done** means implemented and locally verified where evidence exists; **prototype** means a Stage 1 implementation that requires later integration evidence; **later** follows the approved stage plan.

| Requirement                                  | Stage | Status                       | Evidence                                          |
| -------------------------------------------- | ----: | ---------------------------- | ------------------------------------------------- |
| Independent TypeScript/Lit/SVG card          |   0–1 | done                         | `src`, production build                           |
| Layered garage/vehicle/charger artwork       |     1 | done                         | `src/assets`, `src/rendering`, screenshots        |
| BYD Sealion 7 and generic profiles           |     1 | done                         | `src/profiles/vehicles`                           |
| Custom image and normalized port override    |     1 | prototype                    | config schema and renderer                        |
| Right-to-left SOC, interpolated single color |     1 | done                         | `soc.ts`, unit/browser tests                      |
| Charging cable states and proportional speed |     1 | done                         | garage renderer and CSS                           |
| Three attributed source paths                |     1 | done                         | energy/rendering modules                          |
| Required 11/7/4/5/4/2 example                |   1–2 | done                         | energy unit tests                                 |
| Configurable metric ordering                 |     1 | done                         | `metrics` config and card renderer                |
| Interactive production-component demo        |     1 | done                         | `demo`, offline Playwright test                   |
| Responsive desktop/mobile layout             |     1 | done                         | container CSS and Playwright test                 |
| Animation visibility and reduced motion      |     1 | done                         | card lifecycle and CSS                            |
| Entity/attribute resolution                  |     2 | done                         | Resolver tests and bundled SOC browser regression |
| Geographic location and stale handling       |     2 | done                         | Synthetic zone and age tests                      |
| Visual entity and attribute editor           |     2 | done                         | Editor round-trip browser regression              |
| Actual Home Assistant pilot                  |     3 | later                        | —                                                 |
| HACS/release/security validation             |     4 | later                        | Stage 1 download bundle available                 |
| Public repository and v0.1.0 release         |     5 | blocked by explicit approval | —                                                 |
