import { expect, test } from "@playwright/test";

test("opens the built demo from disk and updates the card while offline", async ({
  context,
  page,
}) => {
  const errors: string[] = [];
  const networkRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("request", (request) => {
    if (/^https?:/.test(request.url())) networkRequests.push(request.url());
  });

  await context.setOffline(true);
  const preview = new URL("../../demo-dist/demo/index.html", import.meta.url);
  await page.goto(preview.href);

  await expect(page.locator("main")).toHaveCSS("display", "grid");
  const fill = page.getByTestId("soc-fill");
  await expect(fill).toHaveAttribute("data-soc", "62");
  await expect(page.getByText("If the garage preview is missing")).toBeHidden();
  await page.getByRole("button", { name: "Advance +0.1%" }).click();
  await expect(fill).toHaveAttribute("data-soc", "62.1");
  await page.getByLabel("Vehicle presence").selectOption("false");
  await expect(page.getByTestId("empty-garage")).toBeVisible();
  expect(networkRequests).toEqual([]);
  expect(errors).toEqual([]);
});
