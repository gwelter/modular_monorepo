import { expect, test } from "@playwright/test";

test("a created user shows up in the list and survives a reload", async ({ page }) => {
  const email = `e2e-${crypto.randomUUID()}@example.com`;

  await page.goto("/");
  await page.getByRole("link", { name: "Open users" }).click();
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Add user" }).click();

  await expect(page.getByText(email)).toBeVisible();
  await page.reload();
  await expect(page.getByText(email)).toBeVisible();
});

test("the theme choice is applied and remembered", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("combobox", { name: "Theme" }).click();
  await page.getByRole("option", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveClass("dark");

  await page.reload();
  await expect(page.locator("html")).toHaveClass("dark");
});
