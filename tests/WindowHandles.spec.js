const { test } = require("@playwright/test");

test("Child window handling", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    await page.locator("[href*='documents-request']").click(),
  ]);
  const text = await newPage.locator(".red").textContent();
  console.log(text);
  const arrText = text.split("@");
//   console.log(arrText);
  const email = arrText[1].split(" ")[0];
//   console.log(email);
  await page.locator("#username").fill(email);
  console.log( await page.locator("#username").inputValue());

});
