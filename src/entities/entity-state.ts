import type {
  EntityKey,
  EntityReference,
  EvGarageCardConfig,
} from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";

export const entityReference = (reference?: string | EntityReference) =>
  typeof reference === "string" ? { entity: reference } : reference;

export const available = (
  value: unknown,
): value is string | number | boolean =>
  typeof value === "number"
    ? Number.isFinite(value)
    : typeof value === "boolean" ||
      (typeof value === "string" &&
        !["", "unknown", "unavailable"].includes(value.trim().toLowerCase()));

export const numeric = (value: unknown): number | null => {
  if (
    typeof value !== "number" &&
    (typeof value !== "string" ||
      !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim()))
  )
    return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

export function createEntityReader(
  config: EvGarageCardConfig,
  hass?: HomeAssistant,
  now = Date.now(),
) {
  let nextExpiry: number | undefined;

  return {
    get nextExpiry() {
      return nextExpiry;
    },
    read(key: EntityKey, defaultMaxAge?: number) {
      const reference = entityReference(config.entities?.[key]);
      const entity = reference && hass?.states[reference.entity];
      const value = reference?.attribute
        ? entity?.attributes[reference.attribute]
        : entity?.state;
      const unit =
        reference?.unit ??
        (reference?.attribute
          ? undefined
          : entity?.attributes.unit_of_measurement);
      const maxAge = reference?.stale_after_seconds ?? defaultMaxAge;
      const updated = Date.parse(
        entity?.last_reported ?? entity?.last_updated ?? "",
      );
      const expiry =
        maxAge && maxAge > 0 && Number.isFinite(updated)
          ? updated + maxAge * 1000
          : undefined;
      const usable = entity && available(entity.state) && available(value);
      const stale = Boolean(usable && expiry !== undefined && expiry <= now);
      if (usable && expiry !== undefined && expiry > now) {
        nextExpiry = Math.min(nextExpiry ?? expiry, expiry);
      }
      return {
        entity,
        value: usable && !stale ? value : undefined,
        unit: typeof unit === "string" ? unit : undefined,
        stale,
      };
    },
  };
}

export type EntityReading = ReturnType<
  ReturnType<typeof createEntityReader>["read"]
>;

export function percentage(value: EntityReading["value"]): number | null {
  const n = numeric(
    typeof value === "string" ? value.trim().replace(/%$/, "").trim() : value,
  );
  return n !== null && n >= 0 && n <= 100 ? n : null;
}

export function powerKw(reading: EntityReading): number | null {
  const number = numeric(reading.value);
  if (number === null) return null;
  switch (reading.unit?.trim().toLowerCase()) {
    case "w":
      return number / 1000;
    case "kw":
    case undefined:
      return number;
    default:
      return null;
  }
}
