const {test} = require('@playwright/test');

test("Happy path", async ({page})=>{
     await page.goto("https://rahulshettyacademy.com/client");
     await page.locator("#userEmail").fill("anshika@gmail.com")
     await page.locator("#userPassword").fill("Iamking@000");
     await page.getByRole('button',{name:"Login"}).click();
     await page.waitForLoadState("networkidle");
     const titles = await page.locator(".card-body b").allTextContents();
     console.log(titles);
     

})