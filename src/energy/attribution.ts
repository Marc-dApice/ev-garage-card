export type PowerUnit = "W" | "kW";

export interface PowerMeasurement {
  value: number | null | undefined;
  unit?: PowerUnit;
  stale?: boolean;
}

export interface AttributionInput {
  charger: PowerMeasurement;
  house: PowerMeasurement;
  solar: PowerMeasurement;
  battery: PowerMeasurement;
  grid: PowerMeasurement;
  houseLoadIncludesEv?: boolean;
  batteryDischargePositive?: boolean;
  gridImportPositive?: boolean;
}

export interface AttributionResult {
  chargerKw: number;
  solarKw: number;
  batteryKw: number;
  gridKw: number;
  unattributedKw: number;
  stale: boolean;
}

export const toKilowatts = (measurement: PowerMeasurement): number => {
  if (
    measurement.stale ||
    measurement.value == null ||
    !Number.isFinite(measurement.value)
  )
    return 0;
  return measurement.unit === "W"
    ? measurement.value / 1000
    : measurement.value;
};

const positiveFlow = (
  measurement: PowerMeasurement,
  positiveConvention: boolean,
): number => {
  const value = toKilowatts(measurement) * (positiveConvention ? 1 : -1);
  return Math.max(0, value);
};

/**
 * Estimates which measured sources serve the incremental EV load. This is
 * accounting attribution, not physical electron tracing.
 */
export const attributeEvEnergy = (
  input: AttributionInput,
): AttributionResult => {
  const chargerKw = Math.max(0, toKilowatts(input.charger));
  const houseKw = Math.max(0, toKilowatts(input.house));
  const solarKw = Math.max(0, toKilowatts(input.solar));
  const batteryAvailable = positiveFlow(
    input.battery,
    input.batteryDischargePositive ?? true,
  );
  const gridAvailable = positiveFlow(
    input.grid,
    input.gridImportPositive ?? true,
  );

  if (chargerKw === 0) {
    return {
      chargerKw: 0,
      solarKw: 0,
      batteryKw: 0,
      gridKw: 0,
      unattributedKw: 0,
      stale: Object.values(input).some(
        (value) => typeof value === "object" && value?.stale,
      ),
    };
  }

  const nonEvHouseKw =
    input.houseLoadIncludesEv === false
      ? houseKw
      : Math.max(0, houseKw - chargerKw);
  const solarAvailable =
    input.house.value == null || input.house.stale
      ? 0
      : Math.max(0, solarKw - nonEvHouseKw);
  const importedAvailable = batteryAvailable + gridAvailable;
  const importedAllocation = Math.min(chargerKw, importedAvailable);
  const batteryShare =
    importedAvailable > 0 ? batteryAvailable / importedAvailable : 0;
  const batteryKw = importedAllocation * batteryShare;
  const gridKw = importedAllocation - batteryKw;
  const solarContribution = Math.min(
    solarAvailable,
    chargerKw - importedAllocation,
  );
  const attributed = batteryKw + gridKw + solarContribution;

  return {
    chargerKw,
    solarKw: solarContribution,
    batteryKw,
    gridKw,
    unattributedKw: Math.max(0, chargerKw - attributed),
    stale: [
      input.charger,
      input.house,
      input.solar,
      input.battery,
      input.grid,
    ].some((measurement) => measurement.stale === true),
  };
};
