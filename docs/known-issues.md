# Known issues

1. The owner accepted the default reference-derived vehicle artwork.
2. Live entity updates and availability handling have synthetic browser coverage. The project's first test on Home Assistant is the Stage 3 pilot.
3. The visual editor supports entity and attribute mapping. Advanced location, energy, and state settings use YAML.
4. Browser tests run in a standalone shell, not the Home Assistant frontend. Sections, Masonry, Panel and companion-app claims require the Stage 3 pilot.
5. Energy attribution works from recent available readings. Sensors with different update intervals can produce temporary discrepancies.
6. The proposed MIT licence is pending owner approval.
7. The source demo template requires Vite. Open the generated `demo-dist/demo/index.html` for the offline preview.
8. The earlier HACS build used sample telemetry. Redownload the pilot from the default branch to use your configured entities.
