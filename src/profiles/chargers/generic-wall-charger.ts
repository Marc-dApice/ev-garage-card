import type { ChargerProfile } from "../types";

export const genericWallCharger: ChargerProfile = {
  id: "generic-wall-charger",
  name: "Wall charger",
  asset: "builtin-svg",
  maxPowerKw: 7,
  position: { x: 0.52, y: 0.13 },
  supplyConnection: { x: 0.5, y: 0.02 },
  vehicleConnection: { x: 0.52, y: 0.98 },
};
