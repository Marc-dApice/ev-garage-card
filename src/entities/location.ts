import type { EvGarageCardConfig } from "../types/config";
import { numeric, type EntityReading } from "./entity-state";

export type Presence = "home" | "away" | "unknown" | "stale";

const normalize = (value: unknown) =>
  String(value ?? "")
    .trim()
    .toLowerCase();
export const matches = (value: unknown, options: string[]) =>
  value !== undefined &&
  options.some((option) => normalize(option) === normalize(value));

function coordinates(attributes: Record<string, unknown> | undefined) {
  const lat = numeric(attributes?.latitude);
  const lon = numeric(attributes?.longitude);
  return lat !== null &&
    lon !== null &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180
    ? { lat, lon }
    : null;
}

function withinZone(
  tracker: EntityReading,
  zone: EntityReading,
): boolean | null {
  const position = coordinates(tracker.entity?.attributes);
  const center = coordinates(zone.entity?.attributes);
  const radius = numeric(zone.entity?.attributes.radius);
  if (
    !position ||
    !center ||
    zone.value === undefined ||
    radius === null ||
    radius < 0
  )
    return null;
  const radians = Math.PI / 180;
  const dLat = (center.lat - position.lat) * radians;
  const dLon = (center.lon - position.lon) * radians;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(position.lat * radians) *
      Math.cos(center.lat * radians) *
      Math.sin(dLon / 2) ** 2;
  const meters = 12_742_000 * Math.asin(Math.sqrt(Math.min(1, a)));
  return meters <= radius;
}

export function resolveLocation(
  tracker: EntityReading,
  zone: EntityReading,
  config: EvGarageCardConfig,
) {
  if (tracker.stale) return { presence: "stale", label: "Stale" } as const;
  if (tracker.value === undefined)
    return { presence: "unknown", label: "Unknown" } as const;

  const zoneId = zone.entity?.entity_id;
  const configuredZone = config.entities?.home_zone != null;
  const zoneName = zone.entity?.attributes.friendly_name;
  const names = [zoneId, zoneId?.replace(/^zone\./, ""), zoneName].filter(
    (value): value is string => typeof value === "string",
  );
  const inZones = tracker.entity?.attributes.in_zones;
  const inside = withinZone(tracker, zone);
  let home: boolean;
  if (inside !== null) home = inside;
  else if (matches(tracker.value, config.state_mapping?.home ?? []))
    home = true;
  else if (matches(tracker.value, config.state_mapping?.away ?? []))
    home = false;
  else if (Array.isArray(inZones) && zoneId)
    home = inZones.some((id) => matches(id, names));
  else if (configuredZone && !zoneId)
    return { presence: "unknown", label: "Unknown" } as const;
  else home = matches(tracker.value, configuredZone ? names : ["home"]);

  const awayLabel = matches(tracker.value, ["home", "not_home", "away"])
    ? "Away"
    : String(tracker.value);
  const homeLabel =
    configuredZone && typeof zoneName === "string" ? zoneName : "Home";
  const presence: Presence = home ? "home" : "away";
  return { presence, label: home ? homeLabel : awayLabel };
}
