import type { EvGarageCardConfig } from "./config";

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
      documentationURL?: string;
    }>;
  }

  interface HTMLElementTagNameMap {
    "ev-garage-card": HTMLElement & {
      setConfig(config: EvGarageCardConfig): void;
    };
  }
}

export {};
