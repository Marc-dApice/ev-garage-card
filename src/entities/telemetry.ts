import type { AttributionInput } from "../energy/attribution";
import { genericWallCharger } from "../profiles/chargers";
import { pulseIntervalSeconds } from "../rendering/soc";
import type {
  ChargeState,
  DemoTelemetry,
  EntityKey,
  EvGarageCardConfig,
} from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";
import {
  createEntityReader,
  numeric,
  percentage,
  powerKw,
  type EntityReading,
} from "./entity-state";
import { matches, resolveLocation, type Presence } from "./location";

export interface CardTelemetry {
  soc: number | null;
  present: boolean;
  presence: Presence;
  pluggedIn: boolean | null;
  chargeState: ChargeState;
  chargeDetail?: string;
  conflict?: string;
  chargingPowerKw: number | null;
  maxPowerKw: number;
  demandWindow: boolean | null;
  location: string;
  range: string | null;
  timeToFull: string | null;
  energyPrice?: string | null;
  chargingTarget?: number | null;
  energy: AttributionInput;
  pulse?: { interval: number; estimated: boolean };
  nextExpiry?: number;
}

const chargeStates = {
  fault: ["fault", "error"],
  paused: ["paused", "suspended"],
  charging: ["on", "charging"],
  idle: [
    "off",
    "idle",
    "available",
    "connected",
    "complete",
    "finished",
    "disconnected",
  ],
} as const;

function chargeState(
  value: EntityReading["value"],
  config: EvGarageCardConfig,
): ChargeState {
  for (const key of Object.keys(
    chargeStates,
  ) as (keyof typeof chargeStates)[]) {
    if (matches(value, config.state_mapping?.[key] ?? [...chargeStates[key]]))
      return key;
  }
  return "unknown";
}

function toggle(
  value: EntityReading["value"],
  on = ["on", "true", "1"],
  off = ["off", "false", "0"],
): boolean | null {
  if (matches(value, on)) return true;
  if (matches(value, off)) return false;
  return null;
}

function measuredText(reading: EntityReading): string | null {
  if (reading.value === undefined || typeof reading.value === "boolean")
    return null;
  return reading.unit
    ? `${reading.value} ${reading.unit}`
    : String(reading.value);
}

function duration(reading: EntityReading): string | null {
  const value = numeric(reading.value);
  if (value === null || !reading.unit) return measuredText(reading);
  const minutesPerUnit: Record<string, number> = {
    s: 1 / 60,
    min: 1,
    h: 60,
    d: 1440,
  };
  const scale = minutesPerUnit[reading.unit.toLowerCase()];
  if (value < 0 || scale === undefined) return measuredText(reading);
  const minutes = Math.round(value * scale);
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} h ${minutes % 60} m` : `${minutes} m`;
}

export function resolveTelemetry(
  config: EvGarageCardConfig,
  hass?: HomeAssistant,
  now = Date.now(),
): CardTelemetry {
  const reader = createEntityReader(config, hass, now);
  const readEnergy = (key: EntityKey) => {
    const reading = reader.read(key, config.energy?.stale_after_seconds);
    return { value: powerKw(reading), stale: reading.stale };
  };
  const soc = percentage(reader.read("vehicle_soc").value);
  const { presence, label } = resolveLocation(
    reader.read("vehicle_location", config.location?.stale_after_seconds),
    reader.read("home_zone"),
    config,
  );
  const status = reader.read("charging_status").value;
  const state = chargeState(status, config);
  const pluggedIn = toggle(
    reader.read("plugged_in").value,
    config.state_mapping?.plugged_in ?? [
      "on",
      "true",
      "1",
      "connected",
      "plugged_in",
    ],
    config.state_mapping?.unplugged ?? [
      "off",
      "false",
      "0",
      "disconnected",
      "unplugged",
    ],
  );
  const wall = readEnergy("charging_power");
  const chargingPowerKw =
    wall.value !== null && wall.value >= 0 ? wall.value : null;
  const batteryPower = readEnergy("battery_charging_power").value;
  const efficiency = config.energy?.charging_efficiency ?? 0.9;
  const estimated = batteryPower === null;
  const usableBatteryPower =
    estimated && chargingPowerKw !== null
      ? chargingPowerKw * efficiency
      : batteryPower;
  const measuredInterval = pulseIntervalSeconds(
    config.vehicle?.battery_capacity_kwh,
    usableBatteryPower,
  );
  const fallbackInterval =
    usableBatteryPower === null || usableBatteryPower > 0
      ? config.appearance?.soc_pulse_fallback_seconds
      : undefined;
  const interval = measuredInterval ?? fallbackInterval;
  const conflict =
    presence === "away" && (pluggedIn === true || state === "charging")
      ? "Location and charger disagree"
      : pluggedIn === false && state === "charging"
        ? "Plug and charger disagree"
        : undefined;
  return {
    soc,
    present:
      presence === "home" ||
      (presence !== "away" &&
        config.location?.unavailable_behaviour !== "hide_vehicle"),
    presence,
    pluggedIn,
    chargeState: state,
    chargeDetail:
      state === "unknown" && status !== undefined ? String(status) : undefined,
    conflict,
    chargingPowerKw,
    maxPowerKw: config.charger?.max_power_kw ?? genericWallCharger.maxPowerKw,
    demandWindow: toggle(reader.read("demand_window").value),
    location: label,
    range: measuredText(reader.read("remaining_range")),
    timeToFull: duration(reader.read("time_to_full")),
    energyPrice: measuredText(reader.read("energy_price")),
    chargingTarget: percentage(reader.read("charging_target").value),
    energy: {
      charger: { value: chargingPowerKw, stale: wall.stale },
      house: readEnergy("house_power"),
      solar: readEnergy("solar_power"),
      battery: readEnergy("battery_power"),
      grid: readEnergy("grid_power"),
      houseLoadIncludesEv: config.energy?.house_load_includes_ev,
      batteryDischargePositive: config.energy?.battery_discharge_positive,
      gridImportPositive: config.energy?.grid_import_positive,
    },
    pulse:
      !conflict &&
      state === "charging" &&
      soc !== null &&
      soc < 100 &&
      interval !== undefined &&
      Number.isFinite(interval) &&
      interval > 0
        ? { interval, estimated: estimated || measuredInterval === null }
        : undefined,
    nextExpiry: reader.nextExpiry,
  };
}

export function resolveDemoTelemetry(state: DemoTelemetry): CardTelemetry {
  const unavailable = (key: string) => state.unavailable.includes(key);
  const chargingPowerKw = unavailable("power") ? null : state.chargingPowerKw;
  return {
    ...state,
    soc: unavailable("soc") ? null : state.soc,
    location: unavailable("location")
      ? "Unknown"
      : state.present
        ? state.location
        : "Away",
    presence: unavailable("location")
      ? "unknown"
      : state.present
        ? "home"
        : "away",
    chargingPowerKw,
    range: state.rangeKm == null ? null : `${state.rangeKm} km`,
    energy: {
      charger: { value: chargingPowerKw },
      house: { value: state.houseLoadKw },
      solar: { value: state.solarGenerationKw },
      battery: { value: state.batteryDischargeKw },
      grid: { value: state.gridImportKw },
    },
  };
}
