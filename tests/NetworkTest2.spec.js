import { test, expect } from '@playwright/test';


test("SecurityTest Request intercept", async ({ page }) => {
    const email = "shanthi22r@gmail.com";
    const productName = 'ZARA COAT 3';
   // const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Welcome@123");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=68b2396d514c880g8c54f228' }))
    await page.locator("button:has-text('view')").first().click();
    await page.pause();


});







