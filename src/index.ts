import { EvGarageCard } from "./card/ev-garage-card";

if (!customElements.get("ev-garage-card"))
  customElements.define("ev-garage-card", EvGarageCard);

window.customCards = window.customCards ?? [];
if (!window.customCards.some((card) => card.type === "ev-garage-card")) {
  window.customCards.push({
    type: "ev-garage-card",
    name: "EV Garage Card",
    description: "A premium, manufacturer-independent EV garage visualisation.",
    preview: true,
    documentationURL: "https://github.com/Marc-dApice/ev-garage-card",
  });
}

export { EvGarageCard };
export * from "./energy/attribution";
export * from "./rendering/soc";
export * from "./types/config";
