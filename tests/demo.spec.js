const{test,expect} =require('@playwright/test');

test('Demo test',async({page})=>
{
 //const context=browser.newContext(); 
 //const page=context.newPage();
 await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("#userEmail").fill("shanthi22r@gmail.com");
 await page.locator("input#userPassword").fill("Welcome@123");
 await page.locator("input#loginnnn").click();
  

const products=await page.locator("div.card-body b");

/////////await expect(products.first()).toBeVisible();
///or --- waitForLoadState('networkidle')
////////await page.waitForLoadState('networkidle');
///or --- first().waitFor()
await products.first().waitFor();

const firstProduct=await products.first().textContent();
console.log(firstProduct);
const titles=await products.allTextContents();
const count=await products.count();
console.log(titles);
console.log(count);

////Note: playwright.dev/docs for all functions








});