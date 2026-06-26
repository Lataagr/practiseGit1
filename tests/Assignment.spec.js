const {test,expect} = require('@playwright/test');

test('page playwright test',async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.getByPlaceholder("you@email.com").fill("lata12@gmail.com");
    await page.getByLabel("password").fill("Monu@331022");
       // await page.waitForLoadState('networkidle');

    await page.locator("#login-btn").click();
    await expect(
  page.getByRole('link', { name: 'Browse Events →' })
).toBeVisible();
   // console.log(await page.locator(".card-body b").nth(1).textContent());
     







});