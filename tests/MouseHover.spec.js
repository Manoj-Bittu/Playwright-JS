const { test, expect } = require("@playwright/test");

test("Validations", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.locator("#mousehover").hover();
  await page.locator("[href='#top']").click();
  await page.pause();
});