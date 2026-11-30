const stops = [
  { at: 0, rgb: [255, 48, 48] },
  { at: 25, rgb: [255, 139, 0] },
  { at: 50, rgb: [255, 222, 0] },
  { at: 75, rgb: [164, 255, 18] },
  { at: 100, rgb: [61, 255, 20] },
] as const;

export const clampSoc = (soc: number): number =>
  Math.max(0, Math.min(100, soc));

export const socColor = (soc: number): string => {
  const value = clampSoc(soc);
  const upperIndex = stops.findIndex((stop) => value <= stop.at);
  if (upperIndex <= 0) return `rgb(${stops[0].rgb.join(", ")})`;
  const lower = stops[upperIndex - 1];
  const upper = stops[upperIndex];
  const progress = (value - lower.at) / (upper.at - lower.at);
  const rgb = lower.rgb.map((channel, index) =>
    Math.round(channel + (upper.rgb[index] - channel) * progress),
  );
  return `rgb(${rgb.join(", ")})`;
};

export const socGeometry = (soc: number, x: number, width: number) => {
  const normalized = clampSoc(soc);
  const filledWidth = (width * normalized) / 100;
  const boundaryX = x + width - filledWidth;
  return { normalized, filledWidth, boundaryX };
};

export const pulseIntervalSeconds = (
  usableBatteryCapacityKwh: number | null | undefined,
  batteryChargingPowerKw: number | null | undefined,
): number | null => {
  if (
    usableBatteryCapacityKwh == null ||
    batteryChargingPowerKw == null ||
    !Number.isFinite(usableBatteryCapacityKwh) ||
    !Number.isFinite(batteryChargingPowerKw) ||
    usableBatteryCapacityKwh <= 0 ||
    batteryChargingPowerKw <= 0
  ) {
    return null;
  }
  return (usableBatteryCapacityKwh * 3.6) / batteryChargingPowerKw;
};
