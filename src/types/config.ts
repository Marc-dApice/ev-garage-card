export type ChargeState = "charging" | "idle" | "paused" | "fault" | "unknown";

export interface EntityReference {
  entity: string;
  attribute?: string;
}

export interface EvGarageCardConfig {
  type: "custom:ev-garage-card";
  title?: string;
  vehicle?: {
    profile?: string;
    name?: string;
    image?: string;
    port_x?: number;
    port_y?: number;
    battery_capacity_kwh?: number;
  };
  charger?: {
    profile?: string;
    max_power_kw?: number;
  };
  entities?: Record<string, string | EntityReference>;
  appearance?: {
    animations?: boolean;
    show_energy_sources?: boolean;
    show_metric_tiles?: boolean;
  };
  metrics?: string[];
}

export interface DemoTelemetry {
  soc: number | null;
  present: boolean;
  pluggedIn: boolean;
  chargeState: ChargeState;
  chargingPowerKw: number;
  maxPowerKw: number;
  solarGenerationKw: number;
  batteryDischargeKw: number;
  gridImportKw: number;
  houseLoadKw: number;
  demandWindow: boolean;
  location: string;
  rangeKm: number | null;
  timeToFull: string | null;
  unavailable: string[];
}

export const DEFAULT_DEMO_STATE: DemoTelemetry = {
  soc: 62,
  present: true,
  pluggedIn: true,
  chargeState: "charging",
  chargingPowerKw: 7,
  maxPowerKw: 7,
  solarGenerationKw: 5,
  batteryDischargeKw: 4,
  gridImportKw: 2,
  houseLoadKw: 11,
  demandWindow: true,
  location: "Home",
  rangeKm: 346,
  timeToFull: "3 h 15 m",
  unavailable: [],
};
