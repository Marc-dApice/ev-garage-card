export type ChargeState = "charging" | "idle" | "paused" | "fault" | "unknown";

export const entityLabels = {
  vehicle_soc: "State of charge",
  vehicle_location: "Vehicle location",
  home_zone: "Garage zone",
  plugged_in: "Plugged in",
  charging_status: "Charging status",
  charging_power: "Wall charging power",
  battery_charging_power: "Battery charging power",
  remaining_range: "Remaining range",
  time_to_full: "Time to full",
  demand_window: "Demand window",
  energy_price: "Energy price",
  charging_target: "Charging target",
  solar_power: "Solar power",
  battery_power: "Home battery power",
  grid_power: "Grid power",
  house_power: "House load",
} as const;

export type EntityKey = keyof typeof entityLabels;

export interface EntityReference {
  entity: string;
  attribute?: string;
  unit?: string;
  stale_after_seconds?: number;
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
  state_mapping?: Partial<
    Record<
      | Exclude<ChargeState, "unknown">
      | "plugged_in"
      | "unplugged"
      | "home"
      | "away",
      string[]
    >
  >;
  location?: {
    unavailable_behaviour?: "show_unknown" | "hide_vehicle";
    stale_after_seconds?: number;
  };
  energy?: {
    attribution_policy?: "incremental_ev_load";
    house_load_includes_ev?: boolean;
    grid_import_positive?: boolean;
    battery_discharge_positive?: boolean;
    charging_efficiency?: number;
    stale_after_seconds?: number;
  };
  appearance?: {
    animations?: boolean;
    show_energy_sources?: boolean;
    show_metric_tiles?: boolean;
    soc_pulse_fallback_seconds?: number;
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
