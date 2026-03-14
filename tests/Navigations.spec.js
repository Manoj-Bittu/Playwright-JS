const {test} = require('@playwright/test');

test("Navigations", async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goBack();
    console.log(await page.title());
    await page.goForward();
    console.log(await page.title());
})