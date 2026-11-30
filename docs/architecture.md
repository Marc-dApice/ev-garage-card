# Architecture

## Runtime shape

The card is a Lit custom element registered as `ev-garage-card`. It receives configuration rarely through `setConfig()` and, from Stage 2, Home Assistant state updates through `hass`. All visual layers render inside the element's shadow root.

```text
configuration + hass
        │
        ├─ entity resolution / normalization  (Stage 2)
        ├─ location and presence              (Stage 2)
        ├─ energy attribution                 (pure, implemented)
        │
        └─ normalized view model
                  │
         profile coordinates
                  │
        garage + cable + vehicle + metrics
```

## Module boundaries

| Area           | Location        | Responsibility                                                 |
| -------------- | --------------- | -------------------------------------------------------------- |
| Card lifecycle | `src/card`      | Home Assistant card API, state composition, metric interaction |
| Editor         | `src/editor`    | Stage 1 identity fields; entity selectors expand in Stage 2    |
| Energy         | `src/energy`    | Pure incremental EV load attribution                           |
| Profiles       | `src/profiles`  | Vehicle/charger metadata and normalized attachment points      |
| Rendering      | `src/rendering` | SVG garage, cable, charger, vehicle and SOC geometry           |
| Styles         | `src/styles`    | Visual system, animation, responsiveness and reduced motion    |
| Demo           | `demo`          | Synthetic telemetry harness using the production element       |

## Performance rules

- Lit performs declarative updates; no polling or animation timers are used.
- CSS stroke animations pause when the document is hidden or the card leaves the viewport.
- Reduced-motion preferences disable moving stroke animations.
- SVG connection points are deterministic arithmetic, never runtime geometry calls.
- There are no runtime requests or external assets.

## Compatibility basis

The Stage 1 API surface follows the current Home Assistant custom-card contract: `setConfig`, `hass`, `getCardSize`, `getGridOptions`, `getConfigElement`, `getStubConfig` and `window.customCards` registration. See the [official custom card documentation](https://contributors.home-assistant.io/frontend/custom-ui/card/). Actual Home Assistant pilot evidence is intentionally deferred to Stage 3.
