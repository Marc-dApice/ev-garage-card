import { describe, expect, it } from "vitest";
import { attributeEvEnergy } from "../../src/energy/attribution";
import { resolveTelemetry } from "../../src/entities/telemetry";
import type { EvGarageCardConfig } from "../../src/types/config";
import type { HassEntity, HomeAssistant } from "../../src/types/home-assistant";

const now = Date.parse("2026-01-01T00:10:00Z");
const makeState = (
  id: string,
  state: string,
  attributes: HassEntity["attributes"] = {},
  age = 0,
): HassEntity => ({
  entity_id: id,
  state,
  attributes,
  last_updated: new Date(now - age * 1000).toISOString(),
});
const hass = (...entities: HassEntity[]): HomeAssistant => ({
  states: Object.fromEntries(
    entities.map((entity) => [entity.entity_id, entity]),
  ),
});
const config: EvGarageCardConfig = {
  type: "custom:ev-garage-card",
  vehicle: { battery_capacity_kwh: 80 },
  charger: { max_power_kw: 7 },
  entities: {
    vehicle_soc: "sensor.test_soc",
    vehicle_location: "device_tracker.test_vehicle",
    plugged_in: "binary_sensor.test_plug",
    charging_status: "sensor.test_status",
    charging_power: "sensor.test_charge",
  },
};

describe("Home Assistant telemetry", () => {
  it.each([
    ["0", 0],
    ["72.5", 72.5],
    ["100%", 100],
    ["101", null],
    ["unavailable", null],
    ["unknown", null],
  ])("resolves SOC %s independently from missing entities", (state, soc) => {
    expect(
      resolveTelemetry(config, hass(makeState("sensor.test_soc", state)), now),
    ).toMatchObject({
      soc,
      pluggedIn: null,
      presence: "unknown",
      present: true,
      chargingPowerKw: null,
      chargeState: "unknown",
    });
  });

  it("resolves attributes and invalidates them when the entity becomes unavailable", () => {
    const attributeConfig = {
      ...config,
      entities: {
        ...config.entities,
        vehicle_soc: { entity: "sensor.test_vehicle", attribute: "battery" },
      },
    };
    const data = (state: string) =>
      hass(makeState("sensor.test_vehicle", state, { battery: 36 }));
    expect(resolveTelemetry(attributeConfig, data("parked"), now).soc).toBe(36);
    expect(
      resolveTelemetry(attributeConfig, data("unavailable"), now).soc,
    ).toBeNull();
  });

  it("maps status aliases and uses measured wall power, with estimated pulse timing", () => {
    const configured = { ...config, state_mapping: { charging: ["Running"] } };
    const data = hass(
      makeState("sensor.test_soc", "42"),
      makeState("binary_sensor.test_plug", "on"),
      makeState("sensor.test_status", " running "),
      makeState("sensor.test_charge", "5000", { unit_of_measurement: "W" }),
    );
    const state = resolveTelemetry(configured, data, now);
    expect(state).toMatchObject({
      chargingPowerKw: 5,
      chargeState: "charging",
      pluggedIn: true,
      pulse: { interval: 64, estimated: true },
    });
    const unknown = resolveTelemetry(config, data, now);
    expect(unknown.chargeState).toBe("unknown");
    expect(unknown.pulse).toBeUndefined();
  });

  it.each([
    ["Available", "idle"],
    ["Paused", "paused"],
    ["Fault", "fault"],
    ["unavailable", "unknown"],
  ] as const)("maps %s without a charging pulse", (state, chargeState) =>
    expect(
      resolveTelemetry(
        config,
        hass(makeState("sensor.test_status", state)),
        now,
      ),
    ).toMatchObject({ chargeState, pulse: undefined }),
  );

  it("detects location with synthetic coordinates, expires stale readings and reports conflicts", () => {
    const zoned = {
      ...config,
      location: { stale_after_seconds: 60 },
      entities: { ...config.entities, home_zone: "zone.test_garage" },
    };
    const zone = makeState("zone.test_garage", "0", {
      latitude: 0,
      longitude: 0,
      radius: 120,
      friendly_name: "Test garage",
    });
    const tracker = (longitude: number) =>
      makeState(
        "device_tracker.test_vehicle",
        "not_home",
        { latitude: 0, longitude },
        50,
      );
    const home = hass(zone, tracker(0.0005));
    expect(resolveTelemetry(zoned, home, now)).toMatchObject({
      presence: "home",
      location: "Test garage",
      nextExpiry: now + 10_000,
    });
    expect(resolveTelemetry(zoned, home, now + 10_000)).toMatchObject({
      presence: "stale",
      location: "Stale",
    });
    const away = hass(
      zone,
      tracker(0.01),
      makeState("binary_sensor.test_plug", "on"),
      makeState("sensor.test_soc", "41"),
    );
    expect(resolveTelemetry(zoned, away, now)).toMatchObject({
      presence: "away",
      present: false,
      conflict: "Location and charger disagree",
      soc: 41,
    });
  });

  it("discards old power inputs and treats the remaining shortfall as unattributed", () => {
    const energyConfig = {
      ...config,
      energy: { stale_after_seconds: 60, grid_import_positive: false },
      entities: {
        ...config.entities,
        grid_power: "sensor.test_grid",
        solar_power: "sensor.test_solar",
        house_power: "sensor.test_house",
      },
    };
    const state = resolveTelemetry(
      energyConfig,
      hass(
        makeState("sensor.test_charge", "7", { unit_of_measurement: "kW" }),
        makeState("sensor.test_grid", "-2000", { unit_of_measurement: "W" }),
        makeState("sensor.test_solar", "5", { unit_of_measurement: "kW" }, 80),
        makeState("sensor.test_house", "11", { unit_of_measurement: "kW" }),
      ),
      now,
    );
    expect(state.energy.solar).toEqual({ value: null, stale: true });
    expect(attributeEvEnergy(state.energy)).toMatchObject({
      gridKw: 2,
      solarKw: 0,
      unattributedKw: 5,
      stale: true,
    });
  });
});
