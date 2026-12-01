import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    color: #f6f9fc;
    font-family: var(
      --ha-card-header-font-family,
      Inter,
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif
    );
    container-type: inline-size;
  }

  * {
    box-sizing: border-box;
  }

  .card {
    overflow: hidden;
    border: 1px solid
      color-mix(in srgb, var(--primary-color, #82cfff) 70%, #fff);
    border-radius: var(--ha-card-border-radius, 22px);
    background: #070c12;
    box-shadow:
      0 0 0 1px rgb(114 190 255 / 16%),
      0 0 18px rgb(66 155 255 / 14%),
      0 18px 55px rgb(0 0 0 / 48%);
  }

  .garage-scene {
    display: block;
    width: 100%;
    height: auto;
    min-height: 310px;
    background: #080d13;
  }

  .scene-border {
    fill: none;
    stroke: #8ac9ff;
    stroke-opacity: 0.62;
    stroke-width: 1;
  }

  .top-wall {
    filter: drop-shadow(0 9px 8px rgb(0 0 0 / 65%));
  }

  .wall-edge {
    fill: none;
    stroke: #586878;
    stroke-opacity: 0.45;
    stroke-width: 2;
  }

  .left-wall {
    fill: #0a1118;
    stroke: #263848;
  }

  .garage-door {
    fill: #263444;
    stroke: #6587a8;
    stroke-opacity: 0.6;
  }

  .door-panel {
    fill: none;
    stroke: #070b10;
    stroke-width: 2;
    opacity: 0.75;
  }

  .door-rail {
    fill: none;
    stroke: #020407;
    stroke-width: 8;
    filter: drop-shadow(-5px 0 6px #000);
  }

  .door-light {
    fill: none;
    stroke: #ffb65d;
    stroke-width: 5;
    filter: url(#neon);
  }

  .ceiling-light ellipse {
    fill: #fff;
    stroke: #ffb563;
    stroke-width: 2;
    filter: url(#neon);
  }

  .energy-source {
    color: #8bd5ff;
  }

  .source-solar {
    color: #ffd400;
  }

  .source-battery {
    color: #63ff2c;
  }

  .source-grid {
    color: #19d5ff;
  }

  .source-icon {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.3;
    stroke-linecap: round;
    stroke-linejoin: round;
    filter: drop-shadow(0 0 4px currentColor);
  }

  .source-battery .source-icon path:nth-child(2) {
    fill: currentColor;
    stroke: none;
  }

  .grid-icon {
    stroke-width: 1.7;
  }

  .source-label {
    fill: #eaf1f7;
    font-size: 13px;
    font-weight: 520;
  }

  .source-value {
    fill: #f9fbfd;
    font-size: 17px;
    font-weight: 690;
    letter-spacing: 0.3px;
  }

  .energy-cable-base,
  .energy-cable-flow {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .energy-cable-base {
    stroke: currentColor;
    stroke-width: 6;
    opacity: 0.23;
  }

  .energy-cable-flow {
    stroke: currentColor;
    stroke-width: 4;
    stroke-dasharray: 3 30;
    filter: url(#neon);
    animation: energy-flow var(--flow-duration, 2s) linear infinite;
  }

  .energy-source.is-inactive .energy-cable-base,
  .energy-source.is-inactive .energy-cable-flow {
    opacity: 0.14;
    animation: none;
    filter: none;
  }

  .energy-source.is-inactive .source-icon,
  .energy-source.is-inactive .source-value {
    opacity: 0.38;
    filter: none;
  }

  .unattributed {
    fill: #ffb86b;
    font-size: 9px;
    letter-spacing: 0.3px;
  }

  @keyframes energy-flow {
    to {
      stroke-dashoffset: -66;
    }
  }

  .charger-glow {
    fill: #4dff23;
    opacity: 0.18;
    filter: url(#soft-glow);
  }

  .charger-shell {
    fill: #a8b0ba;
    stroke: #e4eef7;
    stroke-width: 1.2;
    filter: drop-shadow(0 5px 8px #000);
  }

  .charger-face {
    fill: #070d12;
    stroke: #354552;
  }

  .charger-bolt,
  .charger-status {
    fill: #66ff25;
    filter: url(#neon);
  }

  .vehicle-cable {
    color: #a5afba;
  }

  .vehicle-cable.hidden {
    display: none;
  }

  .vehicle-cable.state-charging {
    color: #52ff20;
  }

  .vehicle-cable.state-paused {
    color: #ffb82e;
  }

  .vehicle-cable.state-fault {
    color: #ff3d3d;
  }

  .vehicle-cable.state-unknown {
    color: #9aa7b2;
  }

  .vehicle-cable-base,
  .vehicle-cable-flow {
    fill: none;
    stroke-linecap: round;
  }

  .vehicle-cable-base {
    stroke: currentColor;
    stroke-width: 6;
    opacity: 0.58;
  }

  .vehicle-cable-flow {
    stroke: currentColor;
    stroke-width: 4;
    stroke-dasharray: 5 24;
  }

  .vehicle-cable.state-charging.has-flow .vehicle-cable-flow {
    filter: url(#neon);
    animation: cable-flow var(--cable-duration, 1.1s) linear infinite;
  }

  .vehicle-cable:not(.state-charging) .vehicle-cable-flow,
  .vehicle-cable:not(.has-flow) .vehicle-cable-flow {
    display: none;
  }

  @keyframes cable-flow {
    to {
      stroke-dashoffset: -58;
    }
  }

  .vehicle-shadow {
    fill: #000;
    opacity: 0.7;
    filter: url(#vehicle-shadow);
  }

  .car-body {
    fill: url(#car-body);
    stroke: #94a8bc;
    stroke-width: 1.4;
    filter: drop-shadow(0 6px 8px #000);
  }

  .car-bonnet {
    fill: #273444;
    stroke: #6f8296;
    stroke-width: 1;
  }

  .car-roof {
    fill: url(#car-roof);
    stroke: #8799aa;
    stroke-width: 1.2;
  }

  .glass-panel {
    fill: url(#glass);
    stroke: #607486;
    stroke-width: 1;
  }

  .rear-glass {
    opacity: 0.88;
  }

  .roof-spine,
  .door-line {
    fill: none;
    stroke: #718494;
    stroke-width: 0.8;
    opacity: 0.55;
  }

  .body-highlight {
    fill: none;
    stroke: #d8e6f3;
    stroke-width: 1.2;
    opacity: 0.7;
  }

  .front-detail {
    fill: #101922;
    stroke: #6c8092;
  }

  .headlight {
    fill: #dff7ff;
    stroke: #84d8ff;
    stroke-width: 2;
    filter: url(#neon);
  }

  .tail-light {
    fill: none;
    stroke: #ff3030;
    stroke-width: 4;
    filter: url(#neon);
  }

  .mirror {
    fill: #25313e;
    stroke: #9badbd;
    stroke-width: 1.2;
  }

  .roof-rail {
    fill: none;
    stroke: #cbd7e2;
    stroke-width: 2;
    opacity: 0.7;
  }

  .vehicle-overlay {
    pointer-events: none;
  }

  .vehicle-name {
    fill: #f6f8fb;
    font-size: 17px;
    font-weight: 500;
    letter-spacing: 0.1px;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 55%);
    stroke-width: 3px;
  }

  .soc-number {
    font-size: 38px;
    font-weight: 720;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 55%);
    stroke-width: 3px;
  }

  .soc-separator {
    stroke: #e7edf3;
    stroke-width: 1;
  }

  .charge-label {
    fill: #cbd5de;
    font-size: 17px;
    font-weight: 650;
    paint-order: stroke;
    stroke: rgb(0 0 0 / 70%);
    stroke-width: 3px;
  }

  .charge-label.state-charging {
    fill: #68ff28;
  }

  .charge-label.state-paused {
    fill: #ffbd39;
  }

  .charge-label.state-fault {
    fill: #ff5555;
  }

  .soc-track {
    fill: #161d24;
    stroke: #dfe7ee;
    stroke-width: 1;
  }

  .soc-fill {
    filter: drop-shadow(0 0 7px var(--soc-color));
  }

  .soc-boundary {
    stroke-width: 2.5;
    filter: url(#neon);
  }

  .soc-pulse-track {
    overflow: hidden;
  }

  .soc-pulse {
    fill: #fff;
    opacity: 0;
    animation: soc-pulse var(--soc-pulse-interval) linear infinite;
  }

  @keyframes soc-pulse {
    0% {
      transform: translateX(300px);
      opacity: 0;
    }
    2% {
      opacity: 0.75;
    }
    8%,
    100% {
      transform: translateX(-12px);
      opacity: 0;
    }
  }

  .charge-port .port-glow {
    fill: currentColor;
    opacity: 0.28;
    filter: url(#soft-glow);
  }

  .charge-port .port-ring {
    fill: #06100a;
    stroke: currentColor;
    stroke-width: 3;
    filter: url(#neon);
  }

  .charge-port .port-core {
    fill: currentColor;
  }

  .charge-port.state-charging {
    color: #52ff20;
  }

  .charge-port.state-idle,
  .charge-port.state-unknown {
    color: #aab5bf;
  }

  .charge-port.state-paused {
    color: #ffb82e;
  }

  .charge-port.state-fault {
    color: #ff3d3d;
  }

  .empty-garage text {
    fill: #bac8d4;
    font-size: 22px;
    font-weight: 600;
  }

  .empty-garage .empty-subtitle {
    fill: #718291;
    font-size: 12px;
    font-weight: 450;
  }

  .stale-badge {
    fill: #ffc064;
    font-size: 9px;
    letter-spacing: 1px;
  }

  .location-badge {
    fill: #ffc064;
    font-size: 13px;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(var(--tile-count, 7), minmax(108px, 1fr));
    gap: 0;
    min-height: 78px;
    margin: -1px 8px 8px;
    border: 1px solid rgb(139 191 230 / 48%);
    border-radius: 17px;
    background: linear-gradient(
      180deg,
      rgb(19 28 37 / 96%),
      rgb(7 13 19 / 98%)
    );
    box-shadow: inset 0 1px rgb(255 255 255 / 5%);
  }

  .metric {
    position: relative;
    display: grid;
    grid-template-columns: 34px 1fr;
    gap: 8px;
    align-items: center;
    min-width: 0;
    padding: 13px 12px;
    color: inherit;
    border: 0;
    background: transparent;
    text-align: left;
    font: inherit;
  }

  .metric + .metric::before {
    content: "";
    position: absolute;
    inset: 17px auto 17px 0;
    width: 1px;
    background: linear-gradient(transparent, #7892a8, transparent);
    opacity: 0.8;
  }

  button.metric[aria-disabled="false"] {
    cursor: pointer;
  }

  button.metric[aria-disabled="false"]:hover {
    background: rgb(112 189 255 / 8%);
  }

  .metric-icon {
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    color: #85d5ff;
    font-size: 27px;
    line-height: 1;
    filter: drop-shadow(0 0 4px rgb(83 190 255 / 28%));
  }

  .metric-copy {
    display: grid;
    gap: 4px;
    min-width: 0;
  }

  .metric-label {
    overflow: hidden;
    color: #e7edf3;
    font-size: 11px;
    line-height: 1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .metric-value {
    overflow: hidden;
    color: #69ff2b;
    font-size: 16px;
    font-weight: 680;
    line-height: 1.1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .metric[data-state="fault"] .metric-value,
  .metric[data-state="off"] .metric-value {
    color: #ff6363;
  }

  .metric[data-state="paused"] .metric-value,
  .metric[data-state="unknown"] .metric-value {
    color: #ffc25a;
  }

  :host([data-motion-paused]) .energy-cable-flow,
  :host([data-motion-paused]) .vehicle-cable-flow,
  :host([data-motion-paused]) .soc-pulse {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .energy-cable-flow,
    .vehicle-cable-flow,
    .soc-pulse {
      animation: none !important;
    }
  }

  @container (max-width: 720px) {
    .garage-scene {
      min-height: 0;
    }

    .metrics {
      grid-template-columns: repeat(2, 1fr);
      margin-top: 0;
    }

    .metric:nth-child(odd)::before {
      display: none;
    }
  }

  @container (max-width: 420px) {
    .card {
      border-radius: 16px;
    }

    .metrics {
      margin: 0 5px 5px;
      border-radius: 12px;
    }

    .metric {
      min-height: 66px;
      padding: 10px;
    }
  }
`;
