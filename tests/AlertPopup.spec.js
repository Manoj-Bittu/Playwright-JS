const { test, expect } = require("@playwright/test");

test("Validations", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.locator("#confirmbtn").click();
  page.on("dialog", (dialog) => dialog.accept());
  await page.pause();
});
