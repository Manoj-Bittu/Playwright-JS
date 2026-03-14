// importing test annotation from playwright/test
const { test, expect } = require("@playwright/test");

// first test method
test("Browser Context Playwrite Test", async ({ browser }) => {
  //creating a new isolated browser context
  const context = await browser.newContext();
  // Create a new page
  const page = await context.newPage();
  // navigate to url
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  // get the title and assert
  await expect(page).toHaveTitle("ProtoCommerce");
  await page.locator("[name='name']").first().fill('Manoj');
  await page.locator("[name='email']").fill("manoj@gmail.com");
  await page.getByPlaceholder("Password").fill("manoj@123");
  await page.locator("#exampleCheck1").click();
  await page.locator("#exampleFormControlSelect1").selectOption("Female");
  expect(await page.locator("#inlineRadio3").isDisabled()).toBeTruthy();
  await page.locator("#inlineRadio2").click();
  await page.getByRole('button',{name:"Submit"}).click();
  console.log(await page.locator(".alert-success").textContent());
  await page.pause();
});

test("Page Playwright Test", async ({ page }) => {
  // navigate to url
  await page.goto("https://google.com/");
  await expect(page).toHaveTitle("Google");
});

