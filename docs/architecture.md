# Architecture

## Runtime shape

The card is a Lit custom element registered as `ev-garage-card`. It receives configuration through `setConfig()` and Home Assistant state updates through `hass`. The resolver maps those state objects into a view model for the shadow DOM. The standalone simulator explicitly supplies sample state through `demoState`.

```text
configuration + hass
        │
        ├─ entity resolution / normalization
        ├─ location and presence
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
| Editor         | `src/editor`    | Identity, capacity, entity and attribute mappings              |
| Entities       | `src/entities`  | State, attribute, units, availability, presence and timing     |
| Energy         | `src/energy`    | Pure incremental EV load attribution                           |
| Profiles       | `src/profiles`  | Vehicle/charger metadata and normalized attachment points      |
| Rendering      | `src/rendering` | SVG garage, cable, charger, vehicle and SOC geometry           |
| Styles         | `src/styles`    | Visual system, animation, responsiveness and reduced motion    |
| Demo           | `demo`          | Synthetic telemetry harness using the production element       |

## Performance rules

- Lit performs declarative updates. An optional freshness setting schedules one timer at the next state expiry. Animations use CSS.
- CSS stroke animations pause when the document is hidden or the card leaves the viewport.
- Reduced-motion preferences disable moving stroke animations.
- SVG connection points are deterministic arithmetic, never runtime geometry calls.
- There are no runtime requests or external assets.

## Compatibility basis

The card implements `setConfig`, `hass`, `getCardSize`, `getGridOptions`, `getConfigElement`, `getStubConfig` and `window.customCards` registration. See the [official custom card documentation](https://contributors.home-assistant.io/frontend/custom-ui/card/). Stage 3 verifies these behaviors in Home Assistant itself.
