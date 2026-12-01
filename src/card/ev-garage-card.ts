import { LitElement, html, nothing, type TemplateResult } from "lit";
import { attributeEvEnergy } from "../energy/attribution";
import { entityReference } from "../entities/entity-state";
import {
  resolveDemoTelemetry,
  resolveTelemetry,
  type CardTelemetry,
} from "../entities/telemetry";
import "../editor/ev-garage-card-editor";
import { getVehicleProfile } from "../profiles/vehicles";
import { renderGarage } from "../rendering/garage";
import { cardStyles } from "../styles/card-styles";
import {
  type DemoTelemetry,
  type EntityKey,
  type EvGarageCardConfig,
} from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";

interface MetricDefinition {
  key: string;
  label: string;
  value: string;
  icon: string;
  entityKey?: EntityKey;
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
  "demand_window",
  "energy_price",
  "charging_target",
];

const optionalMetrics = new Map<string, EntityKey>([
  ["time_to_full", "time_to_full"],
  ["remaining_range", "remaining_range"],
  ["demand_window", "demand_window"],
  ["energy_price", "energy_price"],
  ["charging_target", "charging_target"],
]);

export class EvGarageCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    demoState: { attribute: false },
    _config: { state: true },
  };

  static styles = cardStyles;

  hass?: HomeAssistant;
  demoState?: DemoTelemetry;
  private _config?: EvGarageCardConfig;
  private telemetry?: CardTelemetry;
  private expiryTimer?: ReturnType<typeof setTimeout>;
  private visibilityObserver?: IntersectionObserver;
  private inView = true;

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
    };
  }

  static getGridOptions() {
    return { rows: 6, columns: 12, min_rows: 4, min_columns: 6 };
  }

  setConfig(config: EvGarageCardConfig): void {
    if (!config || config.type !== "custom:ev-garage-card") {
      throw new Error("EV Garage Card requires type: custom:ev-garage-card");
    }
    const numericOptions = [
      [
        "vehicle.battery_capacity_kwh",
        config.vehicle?.battery_capacity_kwh,
        Number.MIN_VALUE,
        Infinity,
      ],
      [
        "energy.charging_efficiency",
        config.energy?.charging_efficiency,
        Number.MIN_VALUE,
        1,
      ],
      [
        "location.stale_after_seconds",
        config.location?.stale_after_seconds,
        0,
        Infinity,
      ],
      [
        "energy.stale_after_seconds",
        config.energy?.stale_after_seconds,
        0,
        Infinity,
      ],
      [
        "appearance.soc_pulse_fallback_seconds",
        config.appearance?.soc_pulse_fallback_seconds,
        0,
        Infinity,
      ],
    ] as const;
    for (const [key, value, minimum, maximum] of numericOptions) {
      if (
        value !== undefined &&
        (!Number.isFinite(value) || value < minimum || value > maximum)
      ) {
        throw new Error(`${key} must be a number in the supported range`);
      }
    }
    if (
      Object.values(config.state_mapping ?? {}).some(
        (states) =>
          !Array.isArray(states) ||
          states.some((state) => typeof state !== "string"),
      )
    ) {
      throw new Error(
        "state_mapping entries must be lists of quoted state strings",
      );
    }
    if (
      config.vehicle?.port_x != null &&
      (!Number.isFinite(config.vehicle.port_x) ||
        config.vehicle.port_x < 0 ||
        config.vehicle.port_x > 1)
    ) {
      throw new Error("vehicle.port_x must be between 0 and 1");
    }
    if (
      config.vehicle?.port_y != null &&
      (!Number.isFinite(config.vehicle.port_y) ||
        config.vehicle.port_y < 0 ||
        config.vehicle.port_y > 1)
    ) {
      throw new Error("vehicle.port_y must be between 0 and 1");
    }
    if (
      config.charger?.max_power_kw != null &&
      (!Number.isFinite(config.charger.max_power_kw) ||
        config.charger.max_power_kw < 0)
    ) {
      throw new Error("charger.max_power_kw must be a nonnegative number");
    }
    this._config = structuredClone(config);
  }

  getCardSize(): number {
    return 7;
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.syncDocumentVisibility);
    this.requestUpdate();
    if (typeof IntersectionObserver !== "undefined") {
      this.visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          this.inView = entry?.isIntersecting ?? true;
          this.syncMotion();
        },
        { threshold: 0.01 },
      );
      this.visibilityObserver.observe(this);
    }
  }

  disconnectedCallback(): void {
    clearTimeout(this.expiryTimer);
    document.removeEventListener(
      "visibilitychange",
      this.syncDocumentVisibility,
    );
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = undefined;
    super.disconnectedCallback();
  }

  private syncMotion = (): void => {
    const animationsEnabled = this._config?.appearance?.animations !== false;
    this.toggleAttribute(
      "data-motion-paused",
      !animationsEnabled || document.hidden || !this.inView,
    );
  };

  private syncDocumentVisibility = (): void => this.syncMotion();

  protected willUpdate(): void {
    if (!this._config) return;
    this.telemetry =
      !this.hass && this.demoState
        ? resolveDemoTelemetry(this.demoState)
        : resolveTelemetry(this._config, this.hass);
  }

  protected updated(): void {
    this.syncMotion();
    clearTimeout(this.expiryTimer);
    const deadline = this.telemetry?.nextExpiry;
    if (this.isConnected && deadline !== undefined) {
      const delay = Math.max(1, Math.min(2_147_483_647, deadline - Date.now()));
      this.expiryTimer = setTimeout(() => this.requestUpdate(), delay);
    }
  }

  private openMoreInfo(entityId?: string): void {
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
    state: CardTelemetry,
    vehicleName: string,
  ): MetricDefinition[] {
    const socValue = state.soc == null ? "Unavailable" : `${state.soc}%`;
    const powerValue =
      state.chargingPowerKw === null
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
        value: state.location,
        icon: "⌖",
        entityKey: "vehicle_location",
        state: ["unknown", "stale"].includes(state.presence) ? "unknown" : "on",
      },
      {
        key: "plugged_in",
        label: "Plugged in",
        value:
          state.pluggedIn === null ? "Unknown" : state.pluggedIn ? "Yes" : "No",
        icon: "♧",
        entityKey: "plugged_in",
        state:
          state.pluggedIn === null ? "unknown" : state.pluggedIn ? "on" : "off",
      },
      {
        key: "charging",
        label: "Charging",
        value:
          state.chargeState === "charging"
            ? "On"
            : (state.chargeDetail ??
              state.chargeState[0].toUpperCase() + state.chargeState.slice(1)),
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
        state: state.chargingPowerKw === null ? "unknown" : state.chargeState,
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
        value: state.range ?? "Unavailable",
        icon: "▱",
        entityKey: "remaining_range",
        state: state.range === null ? "unknown" : "on",
      },
      {
        key: "demand_window",
        label: "Demand window",
        value:
          state.demandWindow === null
            ? "Unknown"
            : state.demandWindow
              ? "Active"
              : "Inactive",
        icon: "◉",
        entityKey: "demand_window",
        state:
          state.demandWindow === null
            ? "unknown"
            : state.demandWindow
              ? "on"
              : "off",
      },
      {
        key: "energy_price",
        label: "Energy price",
        value: state.energyPrice ?? "Unavailable",
        icon: "$",
        entityKey: "energy_price",
        state: state.energyPrice == null ? "unknown" : "on",
      },
      {
        key: "charging_target",
        label: "Charging target",
        value:
          state.chargingTarget == null
            ? "Unavailable"
            : `${state.chargingTarget}%`,
        icon: "◎",
        entityKey: "charging_target",
        state: state.chargingTarget == null ? "unknown" : "on",
      },
    ];
  }

  private renderMetric(metric: MetricDefinition): TemplateResult {
    const reference = metric.entityKey
      ? this._config?.entities?.[metric.entityKey]
      : undefined;
    const entityId = entityReference(reference)?.entity;
    const clickable = Boolean(entityId && this.hass?.states[entityId]);
    return html`
      <button
        class="metric"
        type="button"
        data-metric=${metric.key}
        data-state=${metric.state ?? "on"}
        aria-disabled=${String(!clickable)}
        @click=${() => clickable && this.openMoreInfo(entityId)}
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
    if (!this._config || !this.telemetry)
      return html`<div class="card">EV Garage Card is not configured.</div>`;
    const state = this.telemetry;
    const attribution = attributeEvEnergy(state.energy);
    const vehicleProfile = getVehicleProfile(this._config.vehicle?.profile);
    const vehicleName = this._config.vehicle?.name ?? vehicleProfile.name;
    const requested =
      this._config.metrics ??
      DEFAULT_METRICS.filter((metric) => {
        const optional = optionalMetrics.get(metric);
        return !optional || this._config?.entities?.[optional] != null;
      });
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
