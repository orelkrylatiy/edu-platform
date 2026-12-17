
test("Review is a dedicated workspace destination", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Повторение", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Повторение", exact: true })).toBeVisible();
  await expect(page.locator(".review-page")).toBeVisible();
});
