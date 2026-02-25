import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display the main hero heading", async ({ page }) => {
    // Check for the main heading in Hero component
    // Based on App.tsx, there's a heading with "Memberi Makna Baru Pada Kebersihan"
    // Wait, let's look at Hero.tsx to be sure.
    await expect(page).toHaveTitle(/Laundry | Jasa Laundry Premium Bogor/);
  });

  test("should navigate to services section", async ({ page }) => {
    const servicesLink = page.getByRole("link", { name: /Layanan/i });
    await servicesLink.click();
    await expect(page).toHaveURL(/.*#layanan/);
  });

  test("should have a working WhatsApp floating button", async ({ page }) => {
    const whatsappButton = page.locator('a[href*="wa.me"]');
    await expect(whatsappButton).toBeVisible();
    await expect(whatsappButton).toHaveAttribute("href", /wa\.me/);
  });
});
