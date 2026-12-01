# Troubleshooting

## Demo is blank

If you see plain controls with no garage, check which file you opened. The source template at `demo/index.html` depends on Vite to load the production card.

Open the generated `demo-dist/demo/index.html` in your browser for the standalone preview. Rebuild it with `npm run build:demo` after installing dependencies with `npm ci`. For the live development preview, run `npm run dev` and visit [localhost:4173/demo/](http://localhost:4173/demo/).

## Animations do not move

The card pauses when hidden or off-screen and disables movement when the operating system requests reduced motion. A `motion=off` demo query is also used for deterministic screenshots.

## Home Assistant entities do not update the card

If the card remains at the Stage 1 sample value, check that the dashboard resource points to the Stage 2 bundle and only one EV Garage Card resource is installed. Refresh the frontend after replacing the bundle. In **Developer Tools → States**, verify the exact ID configured under `entities.vehicle_soc` and check that it reports a numeric 0–100 state. If the percent lives in an attribute, use the [attribute mapping](configuration.md).
