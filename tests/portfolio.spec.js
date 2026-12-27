const { test, expect } = require("@playwright/test");
const path = require("path");
const { pathToFileURL } = require("url");
const homeUrl = pathToFileURL(path.resolve(__dirname, "../site/index.html")).href;
test.beforeEach(async ({ page }) => { await page.goto(homeUrl); });
test("shows owner name and clickable phone number", async ({ page }) => {
  await expect(page.getByRole("heading", { name: /امیرحسین/ })).toBeVisible();
  const phone = page.locator(".phone-link");
  await expect(phone).toHaveAttribute("href", "tel:09965876793");
  await expect(phone).toContainText("09965876793");
});
test("navigation opens resume and skills sections", async ({ page }) => {
  await page.getByRole("button", { name: "رزومه" }).click();
  await expect(page.locator("#resume")).toBeVisible();
  await expect(page.getByRole("heading", { name: "رزومه من" })).toBeVisible();
  await page.getByRole("button", { name: "مهارت" }).click();
  await expect(page.locator("#skills")).toBeVisible();
  await expect(page.getByRole("heading", { name: "مهارت‌ها" })).toBeVisible();
});
test("returns to the home section", async ({ page }) => {
  await page.getByRole("button", { name: "رزومه" }).click();
  await page.getByRole("button", { name: "HOME" }).click();
  await expect(page.locator("#home")).toBeVisible();
});