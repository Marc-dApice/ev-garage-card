import { svg } from "lit";

export const renderCharger = () => svg`
  <g class="charger" data-testid="charger" transform="translate(495 30)">
    <rect class="charger-glow" x="-7" y="-7" width="62" height="92" rx="20"></rect>
    <rect class="charger-shell" width="48" height="76" rx="14"></rect>
    <rect class="charger-face" x="4" y="5" width="40" height="66" rx="11"></rect>
    <path class="charger-bolt" d="M27 16L17 36H24L20 53L33 29H26Z"></path>
    <rect class="charger-status" x="17" y="61" width="18" height="2.5" rx="1.25"></rect>
  </g>
`;
