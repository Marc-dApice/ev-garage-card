# Known issues

1. The built-in vehicle is an original stylized approximation, not a photorealistic BYD asset. This is intentional until redistribution-safe artwork is approved.
2. Stage 1 uses simulated telemetry. `hass` entity resolution, attributes, staleness and location conflict handling are Stage 2 work.
3. The visual editor contains identity and capacity fields only. Entity selectors and full schema editing are Stage 2 work.
4. Browser tests run in a standalone shell, not the Home Assistant frontend. Sections, Masonry, Panel and companion-app claims require the Stage 3 pilot.
5. Energy attribution is implemented and tested, but configuration for alternate sign conventions is not yet connected to the card schema.
6. The proposed MIT licence is pending owner approval.
7. The source demo template requires Vite. Open the generated `demo-dist/demo/index.html` for the offline preview.
8. The HACS preview uses sample telemetry. An actual Home Assistant installation is pending owner testing.
