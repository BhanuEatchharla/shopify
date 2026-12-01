const { test, expect } = require("@playwright/test");

test("home page loads and product catalog is reachable", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /A better kind of everyday/i })).toBeVisible();
  await page.getByRole("link", { name: /Shop the collection/i }).click();
  await expect(page.getByRole("heading", { name: /Shop all products/i })).toBeVisible();
});

test("customer can add an item to the cart", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("button", { name: /Add to bag/i }).first().click();
  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: /Shopping bag/i })).toBeVisible();
  await expect(page.getByText(/Order summary/i)).toBeVisible();
});
