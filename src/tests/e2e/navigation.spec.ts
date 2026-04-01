import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("loads homepage successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("header").getByText("ATELIER").first()).toBeVisible();
  });

  test("navigates to shop page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Shop all items" }).first().click();
    await expect(page).toHaveURL(/\/shop/);
    await expect(page.locator("article").first()).toBeVisible({ timeout: 15000 });
  });

  test("navigates to product detail", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });
    await page.locator("article").first().locator("a").first().click();
    await expect(page).toHaveURL(/\/shop\/\d+/);
    await expect(page.locator("h1")).toBeVisible({ timeout: 10000 });
  });

  test("navigates to cart page", async ({ page }) => {
    await page.goto("/");
    await page.locator("#cart-icon").click();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByRole("heading", { name: /your cart/i })).toBeVisible();
  });

  test("navigates to wishlist page", async ({ page }) => {
    await page.goto("/");
    await page.locator("header").getByLabel("Wishlist", { exact: true }).click();
    await expect(page).toHaveURL(/\/wishlist/);
    await expect(page.getByRole("heading", { name: /your wishlist/i })).toBeVisible();
  });
});
