import { test, expect } from "@playwright/test";

test.describe("Product Detail Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/shop");
    await page.locator("article").first().waitFor({ timeout: 15000 });
    await page.locator("article").first().locator("a").first().click();
    await expect(page).toHaveURL(/\/shop\/\d+/);
    await page.locator("h1").waitFor({ timeout: 10000 });
  });

  test("displays product information", async ({ page }) => {
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText(/USD \$/)).toBeVisible();
    await expect(page.getByText("Add to Cart")).toBeVisible();
  });

  test("image gallery works", async ({ page }) => {
    const thumbnails = page.locator("button").filter({ has: page.locator("img") });
    if (await thumbnails.count() > 1) {
      const mainImage = page.locator("img").first();
      const initialSrc = await mainImage.getAttribute("src");
      await thumbnails.nth(1).click();
      await page.waitForTimeout(500);
      const newSrc = await mainImage.getAttribute("src");
      expect(newSrc).not.toEqual(initialSrc);
    }
  });

  test("size selector works", async ({ page }) => {
    const sizePills = page.locator("button").filter({ hasText: /^(S|M|L|XL|38|39|40|50 ml|100 ml|One size)$/ });
    if (await sizePills.count() > 1) {
      await sizePills.nth(1).click();
      await expect(sizePills.nth(1)).toHaveAttribute("class", /border-primary|bg-primary|border-foreground|bg-foreground|ring/);
    }
  });

  test("add to cart from detail page", async ({ page }) => {
    await page.getByText("Add to Cart").first().click();
    const cartBadge = page.locator("#cart-icon span");
    await expect(cartBadge).toBeVisible({ timeout: 5000 });
    await expect(cartBadge).toHaveText("1");
  });

  test("wishlist toggle works", async ({ page }) => {
    const wishlistBtn = page.getByText("Add to Wishlist");
    await expect(wishlistBtn).toBeVisible();
    await wishlistBtn.click();

    const wishlistBadge = page.getByLabel("Wishlist").locator("span");
    await expect(wishlistBadge).toBeVisible({ timeout: 3000 });
    await expect(wishlistBadge).toHaveText("1");
  });
});
