import { expect, test } from "@playwright/test";
import type { EvGarageCardEditor } from "../../src/editor/ev-garage-card-editor";
import type { EvGarageCardConfig } from "../../src/types/config";

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  (page as any).__errors = errors;
});

test.afterEach(async ({ page }) => {
  expect((page as any).__errors).toEqual([]);
});

test("renders the 62% active charging prototype", async ({ page }) => {
  await page.goto("/demo/?scenario=combined&motion=off");
  const fill = page.locator('ev-garage-card [data-testid="soc-fill"]');
  await expect(fill).toHaveAttribute("data-soc", "62");
  await expect(page.getByTestId("vehicle-artwork")).toBeVisible();
  await expect(
    page.locator('ev-garage-card [data-source="solar"] .source-value'),
  ).toHaveText("1.0 kW");
  await expect(
    page.locator('ev-garage-card [data-source="battery"] .source-value'),
  ).toHaveText("4.0 kW");
  await expect(
    page.locator('ev-garage-card [data-source="grid"] .source-value'),
  ).toHaveText("2.0 kW");
  await expect(
    page.locator('ev-garage-card [data-testid="vehicle-cable"]'),
  ).toHaveClass(/state-charging/);
});

test("keeps the cable attached to deterministic connection points", async ({
  page,
}) => {
  await page.goto("/demo/?scenario=combined&motion=off");
  const attachment = await page
    .getByTestId("vehicle-cable")
    .evaluate((group) => {
      const path = group.querySelector<SVGPathElement>(".vehicle-cable-base")!;
      const scene = path.ownerSVGElement!;
      const port = scene.querySelector<SVGGElement>(
        '[data-testid="charge-port"]',
      )!;
      const start = path.getPointAtLength(0);
      const end = path.getPointAtLength(path.getTotalLength());
      const cableMatrix = path.getScreenCTM();
      const portMatrix = port.getScreenCTM();
      if (!cableMatrix || !portMatrix)
        throw new Error("SVG attachment is unavailable");
      const cableScreen = end.matrixTransform(cableMatrix);
      const portScreen = new DOMPoint().matrixTransform(portMatrix);
      return {
        start: { x: start.x, y: start.y },
        gap: Math.hypot(
          cableScreen.x - portScreen.x,
          cableScreen.y - portScreen.y,
        ),
      };
    });
  expect(attachment.start).toEqual({ x: 519, y: 106 });
  expect(attachment.gap).toBeLessThan(0.1);
});

test("hides vehicle and connected cable when away", async ({ page }) => {
  await page.goto("/demo/?scenario=away&motion=off");
  await expect(
    page.locator('ev-garage-card [data-testid="empty-garage"]'),
  ).toBeVisible();
  await expect(
    page.locator('ev-garage-card [data-testid="vehicle"]'),
  ).toHaveCount(0);
  await expect(
    page.locator('ev-garage-card [data-testid="vehicle-cable"]'),
  ).toHaveClass(/hidden/);
});

test("shows fault without active cable flow", async ({ page }) => {
  await page.goto("/demo/?scenario=fault&motion=off");
  await expect(
    page.locator('ev-garage-card [data-testid="vehicle-cable"]'),
  ).toHaveClass(/state-fault/);
  await expect(
    page.locator('ev-garage-card [data-metric="charging"] .metric-value'),
  ).toHaveText("Fault");
});

test("mobile layout wraps metric tiles", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile project only");
  await page.goto("/demo/?scenario=combined&motion=off");
  const first = await page
    .locator('ev-garage-card [data-metric="location"]')
    .boundingBox();
  const third = await page
    .locator('ev-garage-card [data-metric="charging"]')
    .boundingBox();
  expect(first).not.toBeNull();
  expect(third).not.toBeNull();
  expect(third!.y).toBeGreaterThan(first!.y);
});

test("the visual editor keeps advanced YAML options when changing SOC", async ({
  page,
}) => {
  await page.goto("/demo/");
  await page.evaluate(async () => {
    await customElements.whenDefined("ev-garage-card-editor");
    const editor = document.createElement(
      "ev-garage-card-editor",
    ) as EvGarageCardEditor;
    editor.setConfig({
      type: "custom:ev-garage-card",
      entities: {
        vehicle_soc: {
          entity: "sensor.test_old",
          attribute: "battery",
          unit: "%",
        },
      },
      energy: { grid_import_positive: false },
      metrics: ["soc"],
    });
    editor.addEventListener("config-changed", (event) => {
      const { config } = (event as CustomEvent<{ config: EvGarageCardConfig }>)
        .detail;
      editor.dataset.lastConfig = JSON.stringify(config);
    });
    document.body.append(editor);
  });
  const input = page.getByLabel("State of charge", { exact: true });
  await input.fill("sensor.test_new");
  await input.dispatchEvent("change");
  const saved = await page
    .locator("ev-garage-card-editor")
    .getAttribute("data-last-config");
  expect(JSON.parse(saved ?? "{}")).toMatchObject({
    entities: {
      vehicle_soc: {
        entity: "sensor.test_new",
        attribute: "battery",
        unit: "%",
      },
    },
    energy: { grid_import_positive: false },
    metrics: ["soc"],
  });
});
