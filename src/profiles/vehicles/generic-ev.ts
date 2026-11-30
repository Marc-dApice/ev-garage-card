import type { VehicleProfile } from "../types";

export const genericEv: VehicleProfile = {
  id: "generic-ev",
  name: "Electric vehicle",
  manufacturer: "Generic",
  model: "EV",
  asset: "builtin-svg",
  imageDimensions: { width: 620, height: 270 },
  orientation: "front-left",
  chargingPort: { x: 0.86, y: 0.2 },
  socOverlay: { x: 0.33, y: 0.31, width: 0.47, height: 0.43 },
};
