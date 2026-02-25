import { test, expect } from "@playwright/test";

test.describe("Admin Authentication", () => {
  test("should show login page", async ({ page }) => {
    await page.goto("/admin/login");
    await expect(
      page.getByRole("heading", { name: /Admin Login/i }),
    ).toBeVisible();
    await expect(page.getByPlaceholder(/name@example.com/i)).toBeVisible();
    await expect(page.getByPlaceholder(/••••••••/i)).toBeVisible();
  });

  test("should allow login with demo credentials", async ({ page }) => {
    await page.goto("/admin/login");

    // Check if there's a "Demo Account" button
    const demoButton = page.getByRole("button", { name: /Gunakan Akun Demo/i });
    if (await demoButton.isVisible()) {
      await demoButton.click();
    } else {
      // Fallback to manual entry if demo button doesn't exist
      await page
        .getByPlaceholder(/name@example.com/i)
        .fill("admin@laundry.com");
      await page.getByPlaceholder(/••••••••/i).fill("admin123");
    }

    await page.getByRole("button", { name: /Sign In|Login/i }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*\/admin\/dashboard/);
    // Use a specific locator to avoid strict mode violation (resolving to multiple elements)
    await expect(
      page
        .locator("main")
        .getByText(/Dashboard/i)
        .first(),
    ).toBeVisible();
  });

  test("should show error on invalid credentials", async ({ page }) => {
    await page.goto("/admin/login");
    await page.getByPlaceholder(/name@example.com/i).fill("wrong@example.com");
    await page.getByPlaceholder(/••••••••/i).fill("wrongpass");
    await page.getByRole("button", { name: /Sign In|Login/i }).click();

    // Should show error message
    // Increasing timeout slightly for error message to appear
    await expect(
      page.getByText(/gagal/i).or(page.getByText(/error/i)),
    ).toBeVisible({ timeout: 10000 });
  });
});
