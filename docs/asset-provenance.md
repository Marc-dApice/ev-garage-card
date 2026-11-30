# Graphical asset provenance

| Asset                    | Source                                                    | Redistribution status                   |
| ------------------------ | --------------------------------------------------------- | --------------------------------------- |
| Garage scene             | Original SVG/CSS authored for this repository             | Project-owned; final licence pending    |
| Default vehicle artwork  | ImageGen cutout derived from the owner-provided reference | Owner approved its use in the prototype |
| Generic vehicle artwork  | Original SVG shapes authored for this repository          | Project-owned; final licence pending    |
| Wall charger             | Original SVG shapes authored for this repository          | Project-owned; final licence pending    |
| Energy and metric icons  | Original SVG paths and generic text glyphs                | Project-owned/system glyph rendering    |
| Approved reference image | Owner-provided visual reference only                      | Not bundled or redistributed            |

The project bundles an edited vehicle cutout at `src/assets/byd-sealion-7-reference.webp`. The full reference mockup stays outside the bundle. The project uses no manufacturer marketing photography.

## ImageGen prompt

The built-in image generation tool edited the owner-provided garage reference. The transparent PNG was encoded as WebP with its alpha channel preserved.

> Use case: background-extraction / precise-object-edit.
> Asset type: transparent vehicle sprite for a Home Assistant dashboard.
> Image 1 is the owner's garage reference and edit source. Isolate only the car from Image 1 into a clean, high-fidelity photorealistic transparent cutout. Preserve the same dark graphite BYD Sealion 7 Performance, directly overhead camera, exact horizontal orientation (bonnet on left, rear on right), wide low body proportions, dark panoramic roof, swept blue-white front lights, thin red tail lights, mirrors and metallic highlights. Keep the whole car, maximize its width within a landscape canvas, and leave a little transparent margin around the mirrors and bumpers. Remove the entire garage backdrop, floor and floor shadow, charger, all energy cables, green charging cable and green port glow. Restore the underlying roof glass and body wherever those elements were: remove all baked-in lettering, percentages, icons, battery meter and separator lines. Preserve a broad uninterrupted dark glass area through the center and right side for separately rendered live UI. Use true transparent alpha outside the car, with clean edges and no checkerboard, border, floor, typography, logo, watermark, or new accessories. Produce only the isolated car.
