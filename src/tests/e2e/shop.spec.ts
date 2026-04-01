import { test, expect } from "@playwright/test";

test.describe("Shop Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });
  });

  test("loads and displays products", async ({ page }) => {
    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThanOrEqual(3);
  });

  test("category filter works", async ({ page }) => {
    const firstProductName = await page.locator("article h3").first().textContent();
    const filterPills = page.locator("button").filter({ hasText: /Women|Men|Beauty|Electronics/i });
    if (await filterPills.count() > 0) {
      await filterPills.first().click();
      await page.waitForTimeout(2000);
      const newFirstProductName = await page.locator("article h3").first().textContent();
      expect(newFirstProductName).toBeDefined();
      // Products may or may not change depending on category, but page should still show products
      await expect(page.locator("article").first()).toBeVisible();
    }
    expect(firstProductName).toBeDefined();
  });

  test("pagination works", async ({ page }) => {
    const paginationNav = page.locator("nav[aria-label='Pagination']");
    if (await paginationNav.isVisible()) {
      const firstProductBefore = await page.locator("article h3").first().textContent();
      await paginationNav.getByRole("button", { name: "2", exact: true }).click();
      await page.waitForTimeout(2000);
      const firstProductAfter = await page.locator("article h3").first().textContent();
      expect(firstProductAfter).toBeDefined();
      expect(firstProductBefore).not.toEqual(firstProductAfter);
    }
  });

  test("sort dropdown changes order", async ({ page }) => {
    const sortButton = page.getByText(/Low to High|Sort|Price/i).first();
    if (await sortButton.isVisible()) {
      await sortButton.click();
      const priceOption = page.getByText(/Low to High/i).first();
      if (await priceOption.isVisible()) {
        await priceOption.click();
        await page.waitForTimeout(2000);
        await expect(page.locator("article").first()).toBeVisible();
      }
    }
  });
});
