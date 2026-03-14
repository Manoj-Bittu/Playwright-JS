const {test} = require('@playwright/test');

test("Invalid login test", async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const password = page.locator("#password");
    const signIn = page.getByRole('button',{name: "Sign in"});
    await page.locator("#username").fill("rahulshettyacademy");
    await password.fill("password");
    await page.locator("[data-style='btn-info']").selectOption("Teacher");
    await page.locator("#terms").click();
    await signIn.click();
    const getErrorMessage = await page.locator("[style*='block']").textContent();
    console.log(getErrorMessage)
    // await page.pause();
    await password.fill("");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    // const getTitle = await cardTitles.first().textContent();
    // console.log(getTitle);
    await page.locator(".card-body a").first().waitFor();
    const allTitles = await page.locator(".card-body a").allTextContents();
    console.log(allTitles);
})