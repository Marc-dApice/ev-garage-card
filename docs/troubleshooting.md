# Troubleshooting

## Demo is blank

If you see plain controls with no garage, check which file you opened. The source template at `demo/index.html` depends on Vite to load the production card.

Open the generated `demo-dist/demo/index.html` in your browser for the standalone preview. Rebuild it with `npm run build:demo` after installing dependencies with `npm ci`. For the live development preview, run `npm run dev` and visit [localhost:4173/demo/](http://localhost:4173/demo/).

## Animations do not move

The card pauses when hidden or off-screen and disables movement when the operating system requests reduced motion. A `motion=off` demo query is also used for deterministic screenshots.

## Home Assistant entities do not update the card

That is expected in Stage 1. Dynamic entity integration begins only after visual acceptance.
