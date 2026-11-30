import { describe, expect, it } from "vitest";
import { attributeEvEnergy } from "../../src/energy/attribution";

const input = (
  values: Partial<
    Record<"charger" | "house" | "solar" | "battery" | "grid", number>
  >,
) => ({
  charger: { value: values.charger ?? 7, unit: "kW" as const },
  house: { value: values.house ?? 11, unit: "kW" as const },
  solar: { value: values.solar ?? 5, unit: "kW" as const },
  battery: { value: values.battery ?? 4, unit: "kW" as const },
  grid: { value: values.grid ?? 2, unit: "kW" as const },
  houseLoadIncludesEv: true,
});

describe("incremental EV energy attribution", () => {
  it("matches the required 11 kW house / 7 kW EV example", () => {
    expect(attributeEvEnergy(input({}))).toMatchObject({
      solarKw: 1,
      batteryKw: 4,
      gridKw: 2,
      unattributedKw: 0,
    });
  });

  it("attributes solar-only charging after non-EV load", () => {
    expect(
      attributeEvEnergy(
        input({ house: 7, charger: 5, solar: 7, battery: 0, grid: 0 }),
      ),
    ).toMatchObject({ solarKw: 5, batteryKw: 0, gridKw: 0 });
  });

  it("attributes battery-only charging", () => {
    expect(
      attributeEvEnergy(
        input({ house: 7, charger: 5, solar: 2, battery: 5, grid: 0 }),
      ),
    ).toMatchObject({ solarKw: 0, batteryKw: 5, gridKw: 0 });
  });

  it("attributes grid-only charging", () => {
    expect(
      attributeEvEnergy(
        input({ house: 7, charger: 5, solar: 2, battery: 0, grid: 5 }),
      ),
    ).toMatchObject({ solarKw: 0, batteryKw: 0, gridKw: 5 });
  });

  it("ignores grid export and battery charging", () => {
    expect(
      attributeEvEnergy(
        input({ charger: 5, house: 7, solar: 2, battery: -2, grid: -3 }),
      ),
    ).toMatchObject({ batteryKw: 0, gridKw: 0, unattributedKw: 5 });
  });

  it("supports inverse sign conventions", () => {
    expect(
      attributeEvEnergy({
        ...input({ charger: 5, house: 7, solar: 2, battery: -2, grid: -3 }),
        batteryDischargePositive: false,
        gridImportPositive: false,
      }),
    ).toMatchObject({ batteryKw: 2, gridKw: 3, unattributedKw: 0 });
  });

  it("converts W to kW", () => {
    const result = attributeEvEnergy({
      charger: { value: 7000, unit: "W" },
      house: { value: 11000, unit: "W" },
      solar: { value: 5000, unit: "W" },
      battery: { value: 4000, unit: "W" },
      grid: { value: 2000, unit: "W" },
    });
    expect(result).toMatchObject({
      chargerKw: 7,
      solarKw: 1,
      batteryKw: 4,
      gridKw: 2,
    });
  });

  it("reports a measurement discrepancy as unattributed", () => {
    expect(
      attributeEvEnergy(
        input({ charger: 7, house: 11, solar: 4, battery: 1, grid: 1 }),
      ),
    ).toMatchObject({ unattributedKw: 5 });
  });

  it("proportionally caps imports that exceed charger load", () => {
    const result = attributeEvEnergy(
      input({ charger: 5, house: 9, solar: 4, battery: 6, grid: 4 }),
    );
    expect(result).toMatchObject({
      batteryKw: 3,
      gridKw: 2,
      solarKw: 0,
      unattributedKw: 0,
    });
  });

  it("never returns negative or excessive contributions", () => {
    const result = attributeEvEnergy(
      input({ charger: 3, house: 1, solar: 50, battery: 50, grid: 50 }),
    );
    expect(
      Object.values(result)
        .filter((value): value is number => typeof value === "number")
        .every((value) => value >= 0),
    ).toBe(true);
    expect(
      result.solarKw + result.batteryKw + result.gridKw,
    ).toBeLessThanOrEqual(result.chargerKw);
  });
});
