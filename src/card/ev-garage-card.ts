import { LitElement, html, nothing, type TemplateResult } from "lit";
import { attributeEvEnergy } from "../energy/attribution";
import "../editor/ev-garage-card-editor";
import { getVehicleProfile } from "../profiles/vehicles";
import { renderGarage } from "../rendering/garage";
import { cardStyles } from "../styles/card-styles";
import {
  DEFAULT_DEMO_STATE,
  type DemoTelemetry,
  type EvGarageCardConfig,
} from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";

interface MetricDefinition {
  key: string;
  label: string;
  value: string;
  icon: string;
  entityKey?: string;
  state?: string;
}

const DEFAULT_METRICS = [
  "location",
  "plugged_in",
  "charging",
  "soc",
  "charge_rate",
  "time_to_full",
  "remaining_range",
];

export class EvGarageCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    demoState: { attribute: false },
    _config: { state: true },
  };

  static styles = cardStyles;

  hass?: HomeAssistant;
  demoState: DemoTelemetry = { ...DEFAULT_DEMO_STATE };
  private _config?: EvGarageCardConfig;
  private visibilityObserver?: IntersectionObserver;

  static getConfigElement(): HTMLElement {
    return document.createElement("ev-garage-card-editor");
  }

  static getStubConfig(): EvGarageCardConfig {
    const vehicle = getVehicleProfile();
    return {
      type: "custom:ev-garage-card",
      title: "EV Garage",
      vehicle: {
        profile: vehicle.id,
        name: vehicle.name,
        battery_capacity_kwh: vehicle.usableBatteryCapacityKwh,
      },
      charger: { profile: "generic-wall-charger", max_power_kw: 7 },
      appearance: {
        animations: true,
        show_energy_sources: true,
        show_metric_tiles: true,
      },
      metrics: [...DEFAULT_METRICS],
    };
  }

  static getGridOptions() {
    return { rows: 6, columns: 12, min_rows: 4, min_columns: 6 };
  }

  setConfig(config: EvGarageCardConfig): void {
    if (!config || config.type !== "custom:ev-garage-card") {
      throw new Error("EV Garage Card requires type: custom:ev-garage-card");
    }
    if (
      config.vehicle?.port_x != null &&
      (config.vehicle.port_x < 0 || config.vehicle.port_x > 1)
    ) {
      throw new Error("vehicle.port_x must be between 0 and 1");
    }
    if (
      config.vehicle?.port_y != null &&
      (config.vehicle.port_y < 0 || config.vehicle.port_y > 1)
    ) {
      throw new Error("vehicle.port_y must be between 0 and 1");
    }
    if (
      config.charger?.max_power_kw != null &&
      config.charger.max_power_kw < 0
    ) {
      throw new Error("charger.max_power_kw cannot be negative");
    }
    this._config = structuredClone(config);
  }

  getCardSize(): number {
    return 7;
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.syncDocumentVisibility);
    if (typeof IntersectionObserver !== "undefined") {
      this.visibilityObserver = new IntersectionObserver(
        ([entry]) => this.syncMotion(entry?.isIntersecting ?? true),
        { threshold: 0.01 },
      );
      this.visibilityObserver.observe(this);
    }
  }

  disconnectedCallback(): void {
    document.removeEventListener(
      "visibilitychange",
      this.syncDocumentVisibility,
    );
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = undefined;
    super.disconnectedCallback();
  }

  private syncMotion = (intersecting = true): void => {
    const animationsEnabled = this._config?.appearance?.animations !== false;
    this.toggleAttribute(
      "data-motion-paused",
      !animationsEnabled || document.hidden || !intersecting,
    );
  };

  private syncDocumentVisibility = (): void => this.syncMotion();

  private openMoreInfo(entityKey?: string): void {
    if (!entityKey) return;
    const reference = this._config?.entities?.[entityKey];
    const entityId =
      typeof reference === "string" ? reference : reference?.entity;
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private metrics(
    state: DemoTelemetry,
    vehicleName: string,
  ): MetricDefinition[] {
    const socValue =
      state.soc == null || state.unavailable.includes("soc")
        ? "Unavailable"
        : `${state.soc}%`;
    const powerValue = state.unavailable.includes("power")
      ? "Unavailable"
      : `${state.chargingPowerKw.toFixed(1)} kW`;
    return [
      {
        key: "vehicle",
        label: "Vehicle",
        value: vehicleName,
        icon: "◇",
      },
      {
        key: "location",
        label: "Location",
        value: state.unavailable.includes("location")
          ? "Unknown"
          : state.location,
        icon: "⌖",
        entityKey: "vehicle_location",
        state: state.unavailable.includes("location") ? "unknown" : "on",
      },
      {
        key: "plugged_in",
        label: "Plugged in",
        value: state.pluggedIn ? "Yes" : "No",
        icon: "♧",
        entityKey: "plugged_in",
        state: state.pluggedIn ? "on" : "off",
      },
      {
        key: "charging",
        label: "Charging",
        value:
          state.chargeState === "charging"
            ? "On"
            : state.chargeState[0].toUpperCase() + state.chargeState.slice(1),
        icon: "ϟ",
        entityKey: "charging_status",
        state: state.chargeState,
      },
      {
        key: "soc",
        label: "State of charge",
        value: socValue,
        icon: "▯",
        entityKey: "vehicle_soc",
        state: state.soc == null ? "unknown" : "on",
      },
      {
        key: "charge_rate",
        label: "Charge rate",
        value: powerValue,
        icon: "↻",
        entityKey: "charging_power",
        state: state.unavailable.includes("power")
          ? "unknown"
          : state.chargeState,
      },
      {
        key: "charger_max",
        label: "Charger maximum",
        value: `${state.maxPowerKw.toFixed(1)} kW`,
        icon: "↟",
      },
      {
        key: "time_to_full",
        label: "Time to 100%",
        value: state.timeToFull ?? "Unavailable",
        icon: "◷",
        entityKey: "time_to_full",
        state: state.timeToFull ? "on" : "unknown",
      },
      {
        key: "remaining_range",
        label: "Range (est.)",
        value: state.rangeKm == null ? "Unavailable" : `${state.rangeKm} km`,
        icon: "▱",
        entityKey: "remaining_range",
        state: state.rangeKm == null ? "unknown" : "on",
      },
      {
        key: "demand_window",
        label: "Demand window",
        value: state.demandWindow ? "Active" : "Inactive",
        icon: "◉",
        entityKey: "demand_window",
        state: state.demandWindow ? "on" : "off",
      },
    ];
  }

  private renderMetric(metric: MetricDefinition): TemplateResult {
    const reference = metric.entityKey
      ? this._config?.entities?.[metric.entityKey]
      : undefined;
    const clickable = Boolean(reference);
    return html`
      <button
        class="metric"
        type="button"
        data-metric=${metric.key}
        data-state=${metric.state ?? "on"}
        aria-disabled=${String(!clickable)}
        @click=${() => this.openMoreInfo(metric.entityKey)}
      >
        <span class="metric-icon" aria-hidden="true">${metric.icon}</span>
        <span class="metric-copy"
          ><span class="metric-label">${metric.label}</span
          ><span class="metric-value">${metric.value}</span></span
        >
      </button>
    `;
  }

  render() {
    if (!this._config)
      return html`<div class="card">EV Garage Card is not configured.</div>`;
    const state = {
      ...this.demoState,
      maxPowerKw:
        this.demoState.maxPowerKw || this._config.charger?.max_power_kw || 7,
    };
    const attribution = attributeEvEnergy({
      charger: {
        value: state.unavailable.includes("power")
          ? null
          : state.chargingPowerKw,
        unit: "kW",
      },
      house: { value: state.houseLoadKw, unit: "kW" },
      solar: { value: state.solarGenerationKw, unit: "kW" },
      battery: { value: state.batteryDischargeKw, unit: "kW" },
      grid: { value: state.gridImportKw, unit: "kW" },
      houseLoadIncludesEv: true,
      batteryDischargePositive: true,
      gridImportPositive: true,
    });
    const vehicleProfile = getVehicleProfile(this._config.vehicle?.profile);
    const vehicleName = this._config.vehicle?.name ?? vehicleProfile.name;
    const requested = this._config.metrics ?? DEFAULT_METRICS;
    const available = this.metrics(state, vehicleName);
    const visibleMetrics = requested
      .map((key) => available.find((metric) => metric.key === key))
      .filter((metric): metric is MetricDefinition => Boolean(metric));

    return html`
      <article class="card" aria-label=${this._config.title ?? "EV Garage"}>
        ${renderGarage({ state, attribution, config: this._config, vehicleName, vehicleProfile })}
        ${
          this._config.appearance?.show_metric_tiles === false
            ? nothing
            : html`<div
                class="metrics"
                style=${`--tile-count:${Math.max(1, visibleMetrics.length)}`}
                data-testid="metrics"
              >
                ${visibleMetrics.map((metric) => this.renderMetric(metric))}
              </div>`
        }
      </article>
    `;
  }
}
