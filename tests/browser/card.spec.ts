import { expect, test } from "@playwright/test";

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
  const cablePath = await page
    .locator('ev-garage-card [data-testid="vehicle-cable"] .vehicle-cable-base')
    .getAttribute("d");
  const portTransform = await page
    .locator('ev-garage-card [data-testid="charge-port"]')
    .getAttribute("transform");
  expect(cablePath).toContain("M519 106");
  expect(cablePath).toContain("761.6 193");
  expect(portTransform).toBe("translate(545.6 54)");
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
