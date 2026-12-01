import { LitElement, css, html, nothing } from "lit";
import { entityReference } from "../entities/entity-state";
import { getVehicleProfile } from "../profiles/vehicles";
import {
  entityLabels,
  type EntityKey,
  type EvGarageCardConfig,
} from "../types/config";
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
    this.publishConfig(next);
  }

  private publishConfig(next: EvGarageCardConfig): void {
    this._config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private updateEntity(
    key: EntityKey,
    field: "entity" | "attribute",
    value: string,
  ): void {
    if (!this._config) return;
    const next = structuredClone(this._config);
    const entities = (next.entities ??= {});
    const original = entities[key];
    const reference = entityReference(original) ?? { entity: "" };
    if (field === "entity") reference.entity = value.trim();
    else if (value.trim()) reference.attribute = value.trim();
    else delete reference.attribute;
    if (!reference.entity) delete entities[key];
    else
      entities[key] =
        (original && typeof original === "object") || reference.attribute
          ? reference
          : reference.entity;
    this.publishConfig(next);
  }

  private renderEntity(key: EntityKey) {
    const label = entityLabels[key];
    const reference = entityReference(this._config?.entities?.[key]);
    const entity = reference?.entity ?? "";
    return html`<div class="entity-fields">
      <label
        >${label}
        ${
          this.hass && customElements.get("ha-selector")
            ? html`<ha-selector
                aria-label=${label}
                .hass=${this.hass}
                .selector=${{ entity: {} }}
                .value=${entity || undefined}
                @value-changed=${(event: CustomEvent<{ value?: string }>) => {
                  event.stopPropagation();
                  this.updateEntity(key, "entity", event.detail.value ?? "");
                }}
              ></ha-selector>`
            : html`<input
                aria-label=${label}
                list="entity-ids"
                .value=${entity}
                @change=${(event: Event) => this.updateEntity(key, "entity", (event.target as HTMLInputElement).value)}
              />`
        }
      </label>
      ${
        entity
          ? html`<label
              >Attribute (optional)
              <input
                aria-label=${`${label} attribute`}
                .value=${reference?.attribute ?? ""}
                @change=${(event: Event) => this.updateEntity(key, "attribute", (event.target as HTMLInputElement).value)}
              />
            </label>`
          : nothing
      }
    </div>`;
  }

  render() {
    if (!this._config) return nothing;
    return html`
      <label
        >Card title<input
          .value=${this._config.title ?? "EV Garage"}
          @input=${(event: InputEvent) => this.updateField("title", (event.target as HTMLInputElement).value)}
      /></label>
      <fieldset>
        <legend>Home Assistant entities</legend>
        <p>Assign the readings you have. Each one updates independently.</p>
        ${(Object.keys(entityLabels) as EntityKey[]).map((key) => this.renderEntity(key))}
        ${
          customElements.get("ha-selector")
            ? nothing
            : html`<datalist id="entity-ids">
                ${Object.keys(this.hass?.states ?? {})
                  .sort()
                  .map((id) => html`<option value=${id}></option>`)}
              </datalist>`
        }
      </fieldset>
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
    fieldset {
      display: grid;
      gap: 12px;
      min-width: 0;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    fieldset p {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 12px;
    }
    .entity-fields {
      display: grid;
      gap: 8px;
    }
  `;
}

if (!customElements.get("ev-garage-card-editor"))
  customElements.define("ev-garage-card-editor", EvGarageCardEditor);
