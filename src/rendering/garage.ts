import { svg } from "lit";
import type { AttributionResult } from "../energy/attribution";
import type { CardTelemetry } from "../entities/telemetry";
import type { VehicleProfile } from "../profiles/types";
import type { EvGarageCardConfig } from "../types/config";
import { renderCharger } from "./charger";
import { sourceIcon } from "./icons";
import { getVehicleArtwork, renderVehicle, vehicleOrigin } from "./vehicle";

interface GarageRenderOptions {
  state: CardTelemetry;
  attribution: AttributionResult;
  config: EvGarageCardConfig;
  vehicleName: string;
  vehicleProfile: VehicleProfile;
}

const formatKw = (value: number): string => `${value.toFixed(1)} kW`;

const source = (
  kind: "solar" | "battery" | "grid",
  label: string,
  value: number | null,
  y: number,
  path: string,
) => {
  const active = value !== null && value > 0;
  const duration = Math.max(0.55, 3.4 - Math.min(7, value ?? 0) * 0.38);
  return svg`
    <g class=${`energy-source source-${kind} ${active ? "is-active" : "is-inactive"}`} data-source=${kind}>
      <g transform=${`translate(47 ${y})`}>${sourceIcon(kind)}</g>
      <text class="source-label" x="78" y=${y - 5}>${label}</text>
      <text class="source-value" x="78" y=${y + 18}>${value === null ? "—" : formatKw(value)}</text>
      <path class="energy-cable-base" d=${path}></path>
      <path class="energy-cable-flow" d=${path} style=${`--flow-duration:${duration}s`}></path>
    </g>
  `;
};

const cableClass = (state: CardTelemetry): string => {
  if (
    !state.present ||
    state.presence !== "home" ||
    state.pluggedIn !== true ||
    state.conflict
  )
    return "hidden";
  return `state-${state.chargeState}`;
};

export const renderGarage = ({
  state,
  attribution,
  config,
  vehicleName,
  vehicleProfile,
}: GarageRenderOptions) => {
  const customImage = config.vehicle?.image;
  const artwork = getVehicleArtwork(vehicleProfile, customImage);
  const defaultPort = customImage
    ? { x: 0.88, y: 0.2 }
    : vehicleProfile.chargingPort;
  const port = {
    x: (config.vehicle?.port_x ?? defaultPort.x) * artwork.width,
    y: (config.vehicle?.port_y ?? defaultPort.y) * artwork.height,
  };
  const absolutePortX = vehicleOrigin.x + port.x;
  const absolutePortY = vehicleOrigin.y + port.y;
  const cablePath = `M519 106 C520 143 560 152 620 152 C705 152 ${absolutePortX - 9} ${absolutePortY - 52} ${absolutePortX} ${absolutePortY}`;
  const powerRatio =
    state.maxPowerKw > 0
      ? Math.min(
          1,
          Math.max(0, (state.chargingPowerKw ?? 0) / state.maxPowerKw),
        )
      : 0;
  const cableDuration = Math.max(0.6, 2.8 - powerRatio * 2);
  const showSources = config.appearance?.show_energy_sources !== false;
  const { charger, solar, house, battery, grid } = state.energy;
  const solarKw =
    charger.value == null || solar.value == null || house.value == null
      ? null
      : attribution.solarKw;
  const batteryKw =
    charger.value == null || battery.value == null
      ? null
      : attribution.batteryKw;
  const gridKw =
    charger.value == null || grid.value == null ? null : attribution.gridKw;
  const locationWarning =
    state.presence === "stale"
      ? "Vehicle location stale"
      : state.presence === "unknown"
        ? "Vehicle location unknown"
        : undefined;

  return svg`
    <svg class="garage-scene" viewBox="0 0 1000 430" role="img" aria-labelledby="garage-title garage-desc">
      <title id="garage-title">${config.title ?? "EV Garage"}</title>
      <desc id="garage-desc">${locationWarning ?? (state.present ? `${vehicleName} is ${state.chargeState}` : "The vehicle is away")}.</desc>
      <defs>
        <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0d141c"></stop>
          <stop offset="0.45" stop-color="#161e27"></stop>
          <stop offset="1" stop-color="#070c12"></stop>
        </linearGradient>
        <radialGradient id="warm-light">
          <stop offset="0" stop-color="#ffd39b" stop-opacity=".7"></stop>
          <stop offset=".38" stop-color="#ffb665" stop-opacity=".18"></stop>
          <stop offset="1" stop-color="#ff9f44" stop-opacity="0"></stop>
        </radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#26313d"></stop>
          <stop offset=".22" stop-color="#121920"></stop>
          <stop offset="1" stop-color="#080c11"></stop>
        </linearGradient>
        <linearGradient id="car-body" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#71839a"></stop>
          <stop offset=".2" stop-color="#2f3b4b"></stop>
          <stop offset=".52" stop-color="#111923"></stop>
          <stop offset=".78" stop-color="#2d3744"></stop>
          <stop offset="1" stop-color="#080c11"></stop>
        </linearGradient>
        <linearGradient id="car-roof" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#1c2733"></stop>
          <stop offset=".46" stop-color="#060b11"></stop>
          <stop offset="1" stop-color="#131c24"></stop>
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#2b3d4e"></stop>
          <stop offset=".45" stop-color="#050a0f"></stop>
          <stop offset="1" stop-color="#162634"></stop>
        </linearGradient>
        <filter id="vehicle-shadow" x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="14"></feGaussianBlur>
        </filter>
        <filter id="neon" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur"></feGaussianBlur>
          <feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
        <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9"></feGaussianBlur>
        </filter>
        <pattern id="floor-texture" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 34L34 0M-8 8L8-8M26 42L42 26" stroke="#9ab0c4" stroke-opacity=".025" stroke-width="1"></path>
          <circle cx="7" cy="8" r=".7" fill="#d8e5ee" opacity=".035"></circle>
        </pattern>
        <clipPath id="garage-clip"><rect x="1" y="1" width="998" height="428" rx="20"></rect></clipPath>
      </defs>

      <g clip-path="url(#garage-clip)">
        <rect class="floor" width="1000" height="430" fill="url(#floor)"></rect>
        <rect width="1000" height="430" fill="url(#floor-texture)"></rect>
        <rect class="top-wall" x="0" y="0" width="1000" height="52" fill="url(#wall)"></rect>
        <path class="wall-edge" d="M0 52H931L952 31H1000"></path>
        <rect class="left-wall" x="0" y="0" width="16" height="430"></rect>
        <rect class="garage-door" x="936" y="0" width="64" height="430"></rect>
        ${[946, 958, 970, 982, 994].map((x) => svg`<path class="door-panel" d=${`M${x} 0V430`}></path>`)}
        <path class="door-rail" d="M934 0V430"></path>
        <path class="door-light" d="M944 47L968 22M944 377L968 401"></path>

        <ellipse class="light-pool" cx="323" cy="63" rx="105" ry="98" fill="url(#warm-light)"></ellipse>
        <ellipse class="light-pool" cx="702" cy="63" rx="105" ry="98" fill="url(#warm-light)"></ellipse>
        <g class="ceiling-light" transform="translate(323 38)"><ellipse rx="16" ry="4"></ellipse></g>
        <g class="ceiling-light" transform="translate(702 38)"><ellipse rx="16" ry="4"></ellipse></g>

        ${
          showSources
            ? svg`
              <g class="energy-network" data-testid="energy-network">
                ${source("solar", "Solar", solarKw, 93, "M144 93H205C229 93 230 112 257 112H488")}
                ${source("battery", "Battery", batteryKw, 148, "M144 148H213C235 148 231 112 265 112H488")}
                ${source("grid", "Grid", gridKw, 203, "M144 203H201C238 203 223 112 272 112H488")}
                ${
                  attribution.unattributedKw >= 0.05
                    ? svg`<text class="unattributed" x="34" y="233">${formatKw(attribution.unattributedKw)} unattributed</text>`
                    : ""
                }
              </g>
            `
            : ""
        }

        ${renderCharger()}

        ${
          state.present
            ? renderVehicle({
                name: vehicleName,
                soc: state.soc,
                chargeState: state.chargeState,
                artwork,
                port,
                pulse: state.pulse,
              })
            : svg`
              <g class="empty-garage" data-testid="empty-garage">
                <text x="560" y="235" text-anchor="middle">${locationWarning ?? "Vehicle away"}</text>
                <text class="empty-subtitle" x="560" y="258" text-anchor="middle">Garage is empty · metrics remain available</text>
              </g>
            `
        }

        <g class=${`vehicle-cable ${cableClass(state)} ${powerRatio > 0 ? "has-flow" : ""}`} data-testid="vehicle-cable">
          <path class="vehicle-cable-base" d=${cablePath}></path>
          <path class="vehicle-cable-flow" d=${cablePath} style=${`--cable-duration:${cableDuration}s`}></path>
        </g>

        ${
          state.conflict || (state.present && locationWarning)
            ? svg`<text class="location-badge" data-testid="location-notice" x="25" y="381">${state.conflict ?? locationWarning}</text>`
            : ""
        }

        ${attribution.stale ? svg`<text class="stale-badge" x="25" y="402">STALE ENERGY DATA</text>` : ""}
      </g>
      <rect class="scene-border" x="1" y="1" width="998" height="428" rx="20"></rect>
    </svg>
  `;
};
