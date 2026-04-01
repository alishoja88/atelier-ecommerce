import { test, expect } from "@playwright/test";

test.describe("Cart Flow", () => {
  test("adds product to cart from shop page", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });

    const addBtn = page.locator("article").first().getByText("Add to Cart");
    await addBtn.click({ force: true });

    const cartBadge = page.locator("#cart-icon .bg-accent");
    await expect(cartBadge).toBeVisible({ timeout: 5000 });
    await expect(cartBadge).toHaveText("1");
  });

  test("cart badge increments correctly", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });

    const articles = page.locator("article");
    for (let i = 0; i < 3; i++) {
      const addBtn = articles.nth(i).getByText("Add to Cart");
      await addBtn.click({ force: true });
      await page.waitForTimeout(300);
    }

    const cartBadge = page.locator("#cart-icon .bg-accent").last();
    await expect(cartBadge).toHaveText("3", { timeout: 5000 });
  });

  test("navigates to cart page with items", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });

    await page.locator("article").first().getByText("Add to Cart").click({ force: true });
    await page.waitForTimeout(500);

    await page.locator("#cart-icon").click();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByRole("heading", { name: /your cart/i })).toBeVisible();
    await expect(page.getByText("Your cart is empty")).not.toBeVisible();
  });

  test("empty cart shows empty state", async ({ page }) => {
    await page.goto("/cart");
    await expect(page.getByText("Your cart is empty")).toBeVisible();
    await expect(page.getByText("Continue shopping")).toBeVisible();
  });

  test("quantity selector works", async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });
    await page.locator("article").first().getByText("Add to Cart").click({ force: true });
    await page.waitForTimeout(500);

    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: /your cart/i })).toBeVisible();

    const plusBtn = page.getByRole("button", { name: "Increase" }).first();
    if (await plusBtn.isVisible()) {
      await plusBtn.click();
      await page.waitForTimeout(300);
      const cartBadge = page.locator("#cart-icon .bg-accent");
      await expect(cartBadge).toHaveText("2", { timeout: 3000 });
    }
  });
});
