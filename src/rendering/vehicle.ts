import { svg } from "lit";
import type { NormalizedPoint, VehicleProfile } from "../profiles/types";
import type { ChargeState } from "../types/config";
import { socColor, socGeometry } from "./soc";

export const vehicleOrigin = { x: 216, y: 139 };
const baseSize = { width: 620, height: 270 };

export function getVehicleArtwork(
  profile: VehicleProfile,
  customImage?: string,
) {
  if (customImage) return { image: customImage, ...baseSize };
  if (profile.asset === "builtin-svg") return baseSize;

  const { width, height } = profile.imageDimensions;
  const scale = Math.min(baseSize.width / width, 286 / height);
  return { image: profile.asset, width: width * scale, height: height * scale };
}

interface VehicleRenderOptions {
  name: string;
  soc: number | null;
  chargeState: ChargeState;
  artwork: { image?: string; width: number; height: number };
  port: NormalizedPoint;
  pulse?: { interval: number; estimated: boolean };
}

const statusLabel = (state: ChargeState): string => {
  const labels: Record<ChargeState, string> = {
    charging: "Charging",
    idle: "Idle",
    paused: "Paused",
    fault: "Fault",
    unknown: "Status unknown",
  };
  return labels[state];
};

export const renderVehicle = ({
  name,
  soc,
  chargeState,
  artwork,
  port,
  pulse,
}: VehicleRenderOptions) => {
  const geometry = socGeometry(soc ?? 0, 254, 300);
  const color = socColor(soc ?? 0);
  const status = statusLabel(chargeState);
  const { image, width, height } = artwork;
  const overlayTransform = `scale(${width / baseSize.width} ${height / baseSize.height})`;

  return svg`
    <g class="vehicle" data-testid="vehicle" transform=${`translate(${vehicleOrigin.x} ${vehicleOrigin.y})`}>
      <ellipse class="vehicle-shadow" cx=${width / 2} cy=${height * 0.53} rx=${width * 0.48} ry=${height * 0.44}></ellipse>
      ${
        image
          ? svg`<image data-testid="vehicle-artwork" href=${image} x="0" y="0" width=${width} height=${height} preserveAspectRatio="xMidYMid meet"></image>`
          : svg`
            <path class="car-body" d="M130 17C82 20 43 41 21 82C7 108 5 155 18 184C39 229 81 251 136 254L521 247C574 244 600 221 607 181L615 95C610 52 581 28 532 23Z"></path>
            <path class="car-bonnet" d="M127 30C86 34 55 51 37 85C25 107 24 155 36 180C53 211 83 229 126 237L183 223C169 177 169 91 187 48Z"></path>
            <path class="car-roof" d="M204 43C241 31 424 31 501 44L552 74L549 195L500 226C414 238 259 236 204 220L176 185L176 84Z"></path>
            <path class="glass-panel" d="M216 52C263 42 409 42 478 51L508 72L493 103L204 102L189 80Z"></path>
            <path class="glass-panel rear-glass" d="M204 112H501L526 137L496 183L204 182L187 156Z"></path>
            <path class="roof-spine" d="M210 106H505M359 48V218"></path>
            <path class="body-highlight" d="M64 65C87 42 117 34 158 33L522 38C564 41 587 59 595 91M62 207C91 235 125 241 177 241L523 234"></path>
            <path class="front-detail" d="M34 89C23 112 22 152 32 177L46 162L43 104Z"></path>
            <path class="headlight headlight-top" d="M43 83C54 65 70 54 91 45L69 73L51 111Z"></path>
            <path class="headlight headlight-bottom" d="M43 184C54 202 71 213 93 221L69 195L51 157Z"></path>
            <path class="tail-light" d="M594 75C607 94 608 113 607 129L596 112L587 78Z"></path>
            <path class="tail-light tail-light-bottom" d="M594 196C606 177 608 157 607 142L596 158L587 193Z"></path>
            <path class="mirror mirror-top" d="M217 36L229 5L249 0L238 38Z"></path>
            <path class="mirror mirror-bottom" d="M217 232L230 263L251 268L238 230Z"></path>
            <path class="door-line" d="M276 44L270 224M447 43L454 225"></path>
            <path class="roof-rail" d="M204 35C280 24 446 25 519 37M204 230C290 242 445 241 514 231"></path>
          `
      }

      <g class="vehicle-overlay" transform=${overlayTransform} aria-label=${`${name}, ${soc == null ? "state of charge unavailable" : `${soc}%`}, ${status}`}>
        <text class="vehicle-name" x="404" y="98" text-anchor="middle">${name}</text>
        <text class="soc-number" x="351" y="151" text-anchor="end" fill=${color}>${soc == null ? "—" : `${soc}%`}</text>
        <line class="soc-separator" x1="371" x2="371" y1="117" y2="153"></line>
        <text class=${`charge-label state-${chargeState}`} x="390" y="146">${chargeState === "charging" ? "ϟ " : ""}${status}</text>
        <rect class="soc-track" data-testid="soc-track" x="254" y="172" width="300" height="15" rx="8"></rect>
        ${
          soc == null
            ? ""
            : svg`
              <rect
                class="soc-fill"
                data-testid="soc-fill"
                data-soc=${geometry.normalized}
                x=${geometry.boundaryX}
                y="172"
                width=${geometry.filledWidth}
                height="15"
                rx="8"
                fill=${color}
                style=${`--soc-color:${color}`}
              ></rect>
              <line
                class="soc-boundary"
                data-testid="soc-boundary"
                x1=${geometry.boundaryX}
                x2=${geometry.boundaryX}
                y1="169"
                y2="190"
                stroke=${color}
              ></line>
            `
        }
        ${
          pulse && soc !== null
            ? svg`
          <svg x="254" y="172" width="300" height="15" class="soc-pulse-track">
            <title>${pulse.estimated ? "Estimated charging pulse" : "Charging pulse timed from battery power"}</title>
            <rect class="soc-pulse" width="12" height="15" rx="6" style=${`--soc-pulse-interval:${pulse.interval}s`}></rect>
          </svg>
        `
            : ""
        }
      </g>

      <g class=${`charge-port state-${chargeState}`} data-testid="charge-port" transform=${`translate(${port.x} ${port.y})`}>
        <circle class="port-glow" r="14"></circle>
        <circle class="port-ring" r="9"></circle>
        <circle class="port-core" r="4"></circle>
      </g>
    </g>
  `;
};
