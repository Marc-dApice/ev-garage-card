import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const output = new URL("../docs/screenshots/", import.meta.url);
await mkdir(output, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1500, height: 1000 },
  deviceScaleFactor: 1,
});
const scenarios = [
  ["vehicle-away", "away"],
  ["vehicle-unplugged", "unplugged"],
  ["connected-idle", "idle"],
  ["charging-low-soc", "low"],
  ["active-charging-62", "combined"],
  ["fully-charged", "full"],
  ["solar-only", "solar"],
  ["combined-sources", "combined"],
  ["charger-fault", "fault"],
];

const prepare = async (scenario) => {
  await page.goto(
    `http://127.0.0.1:4173/demo/?scenario=${scenario}&motion=off`,
  );
  await page.locator("ev-garage-card").waitFor();
  await page.evaluate(() => {
    document.querySelector(".page-header")?.remove();
    document.querySelector(".controls")?.remove();
    const main = document.querySelector("main");
    if (main) {
      main.style.display = "block";
      main.style.width = "1400px";
      main.style.margin = "20px auto";
    }
  });
};

for (const [name, scenario] of scenarios) {
  await prepare(scenario);
  await page
    .locator("ev-garage-card")
    .screenshot({ path: fileURLToPath(new URL(`${name}.png`, output)) });
}

await prepare("combined");
await page.locator("ev-garage-card").screenshot({
  path: fileURLToPath(new URL("prototype-desktop.png", output)),
});

await page.setViewportSize({ width: 390, height: 1200 });
await page.goto("http://127.0.0.1:4173/demo/?scenario=combined&motion=off");
await page.locator("ev-garage-card").waitFor();
await page.evaluate(() => {
  document.querySelector(".page-header")?.remove();
  document.querySelector(".controls")?.remove();
  const main = document.querySelector("main");
  if (main) {
    main.style.display = "block";
    main.style.width = "370px";
    main.style.margin = "10px auto";
  }
});
await page
  .locator("ev-garage-card")
  .screenshot({ path: fileURLToPath(new URL("prototype-mobile.png", output)) });

await browser.close();
console.log(`Captured ${scenarios.length + 2} screenshots in docs/screenshots`);
