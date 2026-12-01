# EV Garage Card

EV Garage Card is a standalone, manufacturer-independent Home Assistant dashboard card that presents an EV, charger and attributed charging-energy sources in a premium bird's-eye garage view.

> **Project status:** The Stage 2 build reads live Home Assistant entities and is ready for an isolated pilot. The earlier public HACS preview shows sample data.

![Stage 1 desktop prototype](docs/screenshots/prototype-desktop.png)

## Current prototype

- SVG garage and charger artwork with a photorealistic vehicle cutout derived from the design reference.
- Right-to-left SOC indicator with interpolated red → orange → yellow → yellow-green → green state color.
- Deterministic, scalable supply and charger cable paths.
- Charging, idle, paused, fault, unplugged and vehicle-away visual states.
- Pure incremental-load energy attribution with discrepancy reporting.
- Responsive metric rail and reduced-motion/visibility handling.
- Interactive demo using simulated Home Assistant-style telemetry.

Build a preview you can double-click and open offline.

```bash
npm ci
npm run build:demo
```

Open `demo-dist/demo/index.html` in your browser. For live reloading while editing, run `npm run dev` and visit [localhost:4173/demo/](http://localhost:4173/demo/). Run `npm run build` to generate both the card bundle and the demo.

## Try it in Home Assistant

Add `https://github.com/Marc-dApice/ev-garage-card` to HACS as a custom **Dashboard** repository, download **EV Garage Card**, and add a Manual card with `type: custom:ev-garage-card` on a test dashboard. See the [installation guide](docs/installation.md) for resource setup and removal.

## Home Assistant configuration

```yaml
type: custom:ev-garage-card
title: EV Garage
vehicle:
  profile: byd-sealion-7-performance
  name: BYD Sealion 7 Performance
  battery_capacity_kwh: 82.5
charger:
  profile: generic-wall-charger
  max_power_kw: 7
entities:
  vehicle_soc: sensor.demo_ev_soc
  vehicle_location: device_tracker.demo_ev
  plugged_in: binary_sensor.demo_ev_connected
  charging_status: sensor.demo_ev_charge_state
  charging_power: sensor.demo_ev_charge_power
```

The entity names above are fictitious. Replace only the IDs you can verify in **Developer Tools → States**. Each reading updates independently, so the card can show SOC with only `vehicle_soc` configured. See [entity and attribute mappings](docs/configuration.md).

## Verification

```bash
npm run check
npx playwright install chromium
npm run test:browser
```

See [project status](docs/development-progress.md), [architecture](docs/architecture.md), [visual comparison](docs/visual-comparison.md), and [known issues](docs/known-issues.md).

## Independence and licensing

This is an independent community project. It is not affiliated with or endorsed by Home Assistant, BYD, SolaX or EVChargo. Built-in graphical assets are original project SVG/CSS artwork; see [asset provenance](docs/asset-provenance.md).

The proposed MIT licence for the project is pending owner approval. The bundled Lit runtime carries its BSD-3-Clause notice in the JavaScript bundle.
