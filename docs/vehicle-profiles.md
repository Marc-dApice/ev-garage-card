# Vehicle profiles

Profiles are data-only objects containing identity, asset, dimensions, orientation, normalized charging port, normalized SOC overlay and optional usable battery capacity.

Initial profiles:

- `byd-sealion-7-performance` uses the photorealistic cutout derived from the owner's garage reference. It is the default.
- `generic-ev` uses the original vector artwork.

Specify a profile under `vehicle.profile`. A custom local asset supplied with `vehicle.image` takes precedence. Use `port_x` and `port_y` to align the connection point.
