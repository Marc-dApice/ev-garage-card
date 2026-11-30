import referenceArtwork from "../../assets/byd-sealion-7-reference.webp?inline";
import type { VehicleProfile } from "../types";

export const bydSealion7Performance: VehicleProfile = {
  id: "byd-sealion-7-performance",
  name: "BYD Sealion 7 Performance",
  manufacturer: "BYD",
  model: "Sealion 7 Performance",
  asset: referenceArtwork,
  imageDimensions: { width: 1774, height: 887 },
  orientation: "front-left",
  chargingPort: { x: 0.91, y: 0.34 },
  socOverlay: { x: 0.33, y: 0.31, width: 0.47, height: 0.43 },
  usableBatteryCapacityKwh: 82.5,
};
