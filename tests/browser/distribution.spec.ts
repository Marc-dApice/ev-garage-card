import { expect, test } from "@playwright/test";
import { fileURLToPath } from "node:url";

test("the HACS bundle renders sample telemetry with a minimal dashboard configuration", async ({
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
          card.setConfig({ type: "custom:ev-garage-card" });
          card.hass = { states: {} };
          document.body.append(card);
        </script>`,
    }),
  );
  await page.goto("/dashboard-preview");
  await expect(page.getByTestId("soc-fill")).toHaveAttribute("data-soc", "62");
  const artwork = page.getByTestId("vehicle-artwork");
  await expect(artwork).toBeVisible();
  expect(
    (await artwork.getAttribute("href"))?.startsWith("data:image/webp;base64,"),
  ).toBe(true);
  expect(errors).toEqual([]);
});
