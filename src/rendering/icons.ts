import { svg } from "lit";

export const sourceIcon = (kind: "solar" | "battery" | "grid") => {
  if (kind === "solar") {
    return svg`<g class="source-icon" aria-hidden="true">
      <circle cx="0" cy="0" r="9"></circle>
      <path d="M0-18V-13M0 13V18M-18 0H-13M13 0H18M-13-13L-9-9M9 9L13 13M13-13L9-9M-9 9L-13 13"></path>
    </g>`;
  }
  if (kind === "battery") {
    return svg`<g class="source-icon" aria-hidden="true">
      <rect x="-14" y="-11" width="28" height="23" rx="2"></rect>
      <path d="M-5-14H5V-11M2-8L-5 2H0L-3 9L7-3H2Z"></path>
    </g>`;
  }
  return svg`<g class="source-icon grid-icon" aria-hidden="true">
    <path d="M0-17L-11 14M0-17L11 14M-7-7H7M-10 2H10M-14 14H14M-6 14L0 4L6 14M0-17V4"></path>
  </g>`;
};
