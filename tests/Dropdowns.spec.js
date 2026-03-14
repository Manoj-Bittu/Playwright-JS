const { test, expect } = require("@playwright/test");

test("Dropdown options", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.pause();
    await page.locator("#dropdown-class-example").selectOption("option3");
    console.log(await page.locator("#dropdown-class-example").inputValue())
    await page.locator(".radioButton").last().click();
    await page.locator("#checkBoxOption1").click();
    await expect(page.locator("#checkBoxOption1")).toBeChecked();
});


