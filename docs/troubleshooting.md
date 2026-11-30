# Troubleshooting

## Demo is blank

Run `npm install` and `npm run dev`, then use the printed local URL ending in `/demo/`. Do not open the HTML file directly.

## Animations do not move

The card pauses when hidden or off-screen and disables movement when the operating system requests reduced motion. A `motion=off` demo query is also used for deterministic screenshots.

## Home Assistant entities do not update the card

That is expected in Stage 1. Dynamic entity integration begins only after visual acceptance.
