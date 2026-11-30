# Configuration

Stage 1 supports prototype identity, profile, appearance and metric-order options. Entity resolution is not yet active.

Key profile options:

- `vehicle.profile`: built-in profile ID.
- `vehicle.name`: displayed vehicle name.
- `vehicle.image`: optional local image URL.
- `vehicle.port_x`, `vehicle.port_y`: normalized 0–1 charging-port override.
- `charger.max_power_kw`: animation speed ceiling.
- `metrics`: ordered list of metric keys.

See the synthetic YAML in the README for the Stage 2 schema direction.
