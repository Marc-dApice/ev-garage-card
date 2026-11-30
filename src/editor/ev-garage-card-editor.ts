import { LitElement, css, html, nothing } from "lit";
import { getVehicleProfile } from "../profiles/vehicles";
import type { EvGarageCardConfig } from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";

export class EvGarageCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  hass?: HomeAssistant;
  private _config?: EvGarageCardConfig;

  setConfig(config: EvGarageCardConfig): void {
    this._config = config;
  }

  private updateField(
    path: "title" | "vehicle.name" | "charger.max_power_kw",
    value: string,
  ): void {
    if (!this._config) return;
    const next = structuredClone(this._config);
    if (path === "title") next.title = value;
    if (path === "vehicle.name")
      next.vehicle = { ...next.vehicle, name: value };
    if (path === "charger.max_power_kw") {
      next.charger = {
        ...next.charger,
        max_power_kw: Math.max(0, Number(value) || 0),
      };
    }
    this._config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this._config) return nothing;
    return html`
      <div class="notice">
        Stage 1 editor · entity selectors arrive in Stage 2
      </div>
      <label
        >Card title<input
          .value=${this._config.title ?? "EV Garage"}
          @input=${(event: InputEvent) => this.updateField("title", (event.target as HTMLInputElement).value)}
      /></label>
      <label
        >Vehicle name<input
          .value=${this._config.vehicle?.name ?? getVehicleProfile(this._config.vehicle?.profile).name}
          @input=${(event: InputEvent) => this.updateField("vehicle.name", (event.target as HTMLInputElement).value)}
      /></label>
      <label
        >Charger maximum (kW)<input
          type="number"
          min="0"
          step="0.1"
          .value=${String(this._config.charger?.max_power_kw ?? 7)}
          @input=${(event: InputEvent) => this.updateField("charger.max_power_kw", (event.target as HTMLInputElement).value)}
      /></label>
    `;
  }

  static styles = css`
    :host {
      display: grid;
      gap: 14px;
      padding: 8px 0;
    }
    label {
      display: grid;
      gap: 6px;
      color: var(--primary-text-color);
      font-size: 13px;
    }
    input {
      box-sizing: border-box;
      width: 100%;
      padding: 10px 12px;
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: var(--card-background-color);
      font: inherit;
    }
    .notice {
      padding: 10px 12px;
      color: var(--secondary-text-color);
      border-radius: 8px;
      background: color-mix(in srgb, var(--primary-color) 10%, transparent);
      font-size: 12px;
    }
  `;
}

if (!customElements.get("ev-garage-card-editor"))
  customElements.define("ev-garage-card-editor", EvGarageCardEditor);
