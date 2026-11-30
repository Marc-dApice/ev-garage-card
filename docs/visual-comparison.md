# Visual comparison with approved reference

The Stage 1 prototype preserves the reference composition: wide dark garage, flat left wall, upper charger, vertical right-hand door panels, warm ceiling lights, left energy-source feeds, horizontally oriented top-view vehicle and an inset bottom metric rail.

## Material deviations

- **Vehicle fidelity:** the default profile now uses a cutout edited from the reference. It preserves the overhead angle, graphite finish, and blue-white and red lighting. The dashboard draws the roof text, state of charge, port, and cable separately.
- **Perspective:** the reference contains richer wall/door perspective and ray-traced reflections. The prototype uses a flatter scalable SVG scene to keep attachment geometry deterministic.
- **Typography/icons:** the prototype uses system fonts and original glyph/icon treatments, while the mockup's exact font and icon set are unknown.
- **Energy feed placement:** source paths and merge geometry are close to the reference but moved slightly to maintain separation at narrow widths.
- **Metric density:** desktop matches the seven-tile rail. Mobile intentionally wraps tiles into two columns rather than shrinking them to illegibility.
- **SOC color:** at 62%, the brief's interpolation produces yellow-green. The reference image shows bright green; the implementation follows the written SOC color requirements.

Review the revised car placement in [the desktop screenshot](screenshots/prototype-desktop.png) and [the mobile screenshot](screenshots/prototype-mobile.png).
