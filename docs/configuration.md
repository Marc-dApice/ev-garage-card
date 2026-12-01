# Configuration

The live card reads the states Home Assistant supplies to it. No entity mapping is required for the card to render. Each sensor is optional.

```yaml
type: custom:ev-garage-card
title: Garage
entities:
  vehicle_soc: sensor.test_ev_battery
  battery_charging_power:
    entity: sensor.test_ev
    attribute: battery_input
    unit: W
```

Replace these fictitious IDs with your own. An entity can be a simple ID or a mapping with `entity`, optional `attribute`, optional `unit`, and optional `stale_after_seconds`. Unit overrides are useful for numeric attributes. Numeric SOC accepts 0–100, including decimals. Missing, stale, invalid, and unavailable values display as unknown or unavailable. Other readings stay active.

| Mapping                                                     | Value                                                                                            |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `vehicle_soc`, `charging_target`                            | Percentage                                                                                       |
| `vehicle_location`, `home_zone`                             | Tracker state or coordinates, and optional zone entity. With no zone configured, `home` is used. |
| `plugged_in`, `demand_window`                               | Boolean state                                                                                    |
| `charging_status`                                           | Charging, idle, paused, or fault                                                                 |
| `charging_power`, `battery_charging_power`                  | Wall draw and actual battery input respectively                                                  |
| `house_power`, `solar_power`, `battery_power`, `grid_power` | Power readings for estimated source attribution                                                  |
| `remaining_range`, `time_to_full`, `energy_price`           | Optional readings with their reported units                                                      |

Power sensors accept W or kW. Unitless power numbers are interpreted as kW. When available, battery input determines SOC pulse timing. Otherwise wall input and `energy.charging_efficiency` (default 0.9) estimate the interval when the usable capacity is configured. An optional `appearance.soc_pulse_fallback_seconds` supplies a decorative interval when the interval cannot be derived.

Set `state_mapping` to map provider strings. Supported keys are `charging`, `idle`, `paused`, `fault`, `plugged_in`, `unplugged`, `home`, and `away`. For example, `charging: ["Charging", "Running"]` under `state_mapping`. The lists replace defaults for their keys. State matching is case-insensitive.

Use `location.stale_after_seconds` to flag aged location and `location.unavailable_behaviour: hide_vehicle` to hide the car in that case. The default leaves the car visible with a location notice and hides the cable. A zone match shows that the car is in the zone and cannot establish whether it is inside the garage. Away vehicles retain their valid metric readings.

`energy.house_load_includes_ev`, `energy.grid_import_positive`, and `energy.battery_discharge_positive` default to true. Use `energy.stale_after_seconds` to bound reading age, in addition to optional per-entity thresholds. Attribution uses the latest available values, which may be timestamped differently. Unaccounted charging power is shown separately.

Key profile options:

- `vehicle.profile`: built-in profile ID.
- `vehicle.name`: displayed vehicle name.
- `vehicle.image`: optional local image URL.
- `vehicle.port_x`, `vehicle.port_y`: normalized 0–1 charging-port override.
- `charger.max_power_kw`: animation speed ceiling.
- `metrics`: ordered list of metric keys.

The visual editor can assign the entity IDs and attributes. Advanced state mappings, units, freshness and attribution options can be edited in YAML.
