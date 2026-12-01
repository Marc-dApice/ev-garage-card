import { expect, test } from "@playwright/test";
import { fileURLToPath } from "node:url";

test("the built dashboard resource follows live SOC when other sensors are missing", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.route("/hacsfiles/ev-garage-card/ev-garage-card.js", (route) =>
    route.fulfill({
      path: fileURLToPath(
        new URL("../../dist/ev-garage-card.js", import.meta.url),
      ),
      contentType: "text/javascript",
    }),
  );
  await page.route("/dashboard-preview", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <script type="module">
          import "/hacsfiles/ev-garage-card/ev-garage-card.js";
          const card = document.createElement("ev-garage-card");
          card.setConfig({ type: "custom:ev-garage-card", entities: {
            vehicle_soc: "sensor.test_soc",
            vehicle_location: "device_tracker.test_vehicle",
            plugged_in: "binary_sensor.not_present",
            charging_power: "sensor.not_present",
          } });
          window.setSoc = (state) => {
            card.hass = { states: {
              "sensor.test_soc": { entity_id: "sensor.test_soc", state, attributes: { unit_of_measurement: "%" } },
              "device_tracker.test_vehicle": { entity_id: "device_tracker.test_vehicle", state: "home", attributes: {} },
            } };
          };
          window.setSoc("37");
          document.body.append(card);
        </script>`,
    }),
  );
  await page.goto("/dashboard-preview");
  await expect(page.getByTestId("soc-fill")).toHaveAttribute("data-soc", "37");
  const soc = page.locator('[data-metric="soc"] .metric-value');
  await expect(soc).toHaveText("37%");
  await expect(
    page.locator('[data-metric="plugged_in"] .metric-value'),
  ).toHaveText("Unknown");
  await expect(
    page.locator('[data-metric="charge_rate"] .metric-value'),
  ).toHaveText("Unavailable");
  const updateSoc = (value: string) =>
    page.evaluate(
      (state) =>
        (window as unknown as { setSoc: (state: string) => void }).setSoc(
          state,
        ),
      value,
    );
  await updateSoc("78.5");
  await expect(page.getByTestId("soc-fill")).toHaveAttribute(
    "data-soc",
    "78.5",
  );
  await expect(soc).toHaveText("78.5%");
  await updateSoc("unavailable");
  await expect(page.getByTestId("soc-fill")).toHaveCount(0);
  await expect(soc).toHaveText("Unavailable");
  await updateSoc("0");
  await expect(page.getByTestId("soc-fill")).toHaveAttribute("data-soc", "0");
  await expect(soc).toHaveText("0%");
  const artwork = page.getByTestId("vehicle-artwork");
  await expect(artwork).toBeVisible();
  expect(
    (await artwork.getAttribute("href"))?.startsWith("data:image/webp;base64,"),
  ).toBe(true);
  expect(errors).toEqual([]);
});
