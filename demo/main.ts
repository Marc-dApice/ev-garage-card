import { EvGarageCard } from "../src/card/ev-garage-card";
import "../src/index";
import {
  DEFAULT_DEMO_STATE,
  type ChargeState,
  type DemoTelemetry,
} from "../src/types/config";

const scenarios: Record<string, Partial<DemoTelemetry>> = {
  combined: {},
  away: {
    present: false,
    pluggedIn: false,
    chargeState: "idle",
    chargingPowerKw: 0,
  },
  unplugged: { pluggedIn: false, chargeState: "idle", chargingPowerKw: 0 },
  idle: { pluggedIn: true, chargeState: "idle", chargingPowerKw: 0 },
  low: {
    soc: 10,
    chargeState: "charging",
    chargingPowerKw: 2,
    houseLoadKw: 6,
    solarGenerationKw: 5,
    batteryDischargeKw: 0,
    gridImportKw: 1,
  },
  full: {
    soc: 100,
    chargeState: "idle",
    chargingPowerKw: 0,
    timeToFull: "Complete",
  },
  solar: {
    chargeState: "charging",
    chargingPowerKw: 5,
    houseLoadKw: 7,
    solarGenerationKw: 7,
    batteryDischargeKw: 0,
    gridImportKw: 0,
  },
  fault: { chargeState: "fault", chargingPowerKw: 0 },
};

const query = new URLSearchParams(location.search);
const scenario =
  scenarios[query.get("scenario") ?? "combined"] ?? scenarios.combined;
const state: DemoTelemetry = {
  ...DEFAULT_DEMO_STATE,
  ...scenario,
  unavailable: [],
};

const card = document.querySelector<EvGarageCard>("#garage-card");
if (!card) throw new Error("Demo card host was not found");
card.setConfig({
  type: "custom:ev-garage-card",
  title: "EV Garage",
  vehicle: {
    profile: "byd-sealion-7-performance",
    name: "BYD Sealion 7 Performance",
    battery_capacity_kwh: 82.5,
  },
  charger: { profile: "generic-wall-charger", max_power_kw: 7 },
  appearance: {
    animations: query.get("motion") !== "off",
    show_energy_sources: true,
    show_metric_tiles: true,
  },
  metrics: [
    "location",
    "plugged_in",
    "charging",
    "soc",
    "charge_rate",
    "time_to_full",
    "remaining_range",
  ],
});

const syncCard = (): void => {
  card.demoState = { ...state, unavailable: [...state.unavailable] };
  card.requestUpdate();
  const output = document.querySelector<HTMLOutputElement>("#soc-output");
  if (output)
    output.value =
      state.soc == null
        ? "Unavailable"
        : `${state.soc.toFixed(1).replace(".0", "")}%`;
};

const form = document.querySelector<HTMLFormElement>("#telemetry-form");
form?.addEventListener("input", (event) => {
  const input = event.target as HTMLInputElement | HTMLSelectElement;
  const key = input.dataset.key as keyof DemoTelemetry | undefined;
  if (!key) return;
  if (["present", "pluggedIn", "demandWindow"].includes(key)) {
    (state as any)[key] = input.value === "true";
  } else if (key === "chargeState") {
    state.chargeState = input.value as ChargeState;
  } else {
    (state as any)[key] = Number(input.value);
  }
  syncCard();
});

document
  .querySelector<HTMLSelectElement>("#unavailable")
  ?.addEventListener("change", (event) => {
    const value = (event.target as HTMLSelectElement).value;
    state.unavailable = value ? [value] : [];
    syncCard();
  });

document
  .querySelector<HTMLButtonElement>("#advance")
  ?.addEventListener("click", () => {
    state.soc = Math.min(100, (state.soc ?? 0) + 0.1);
    state.rangeKm =
      state.rangeKm == null ? null : Math.round(state.rangeKm + 0.5);
    const slider = document.querySelector<HTMLInputElement>(
      'input[data-key="soc"]',
    );
    if (slider) slider.value = String(Math.round(state.soc));
    syncCard();
  });

syncCard();
