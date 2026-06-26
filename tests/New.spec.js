const {test,expect} = require('@playwright/test');

test('Browser context playwright test', async ({ page }) => {

  const email = 'bir@yopmail.com';
  const password = 'Admin#123';

  // Go to site
  await page.goto("https://tt.ekonek.com/login");

  // Login
  await page.locator("#email_or_phone").fill(email);                   
  await page.locator("#password").fill(password);       
 
 await page.locator("#termsandconditions").click();
   await page.locator("#btn-login").click();   
   
//await page.getByText("Order Validation").click();
await page.getByRole('link', { name: 'Order Validation' }).click();
await page.locator("#tabulator-html-filter-field").selectOption("Order ID");

await page.locator("#tabulator-html-filter-value").fill("SO2026ABC10003234");
//await page.getByRole('button', { name: 'GO' }).click();
await page.waitForTimeout(1000);

await page.locator("#tabulator-html-filter-go").click();
await page.reload();





await page.pause();
 

});