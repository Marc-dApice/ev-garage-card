export interface NormalizedPoint {
  x: number;
  y: number;
}

export interface VehicleProfile {
  id: string;
  name: string;
  manufacturer: string;
  model: string;
  asset: "builtin-svg" | string;
  imageDimensions: { width: number; height: number };
  orientation: "front-left" | "front-right";
  chargingPort: NormalizedPoint;
  socOverlay: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  usableBatteryCapacityKwh?: number;
}

export interface ChargerProfile {
  id: string;
  name: string;
  asset: "builtin-svg" | string;
  maxPowerKw: number;
  position: NormalizedPoint;
  supplyConnection: NormalizedPoint;
  vehicleConnection: NormalizedPoint;
}
