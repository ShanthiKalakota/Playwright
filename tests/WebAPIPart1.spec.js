const { test, expect,request } = require('@playwright/test');
const{ApiUtils}=require('../utils/ApiUtils');


const loginPayload={userEmail:"shanthi22r@gmail.com",userPassword:"Welcome@123"};
const orderPayload={"orders":[{country:"India",productOrderedId:"6960ea76c941646b7a8b3dd5"}]};

let response;
//********************** */
// "scripts": {
  //   "test":"npx playwright test tests/WebAPIPart1.spec.js"
  // },
////////////////////////////////
test.beforeAll( async()=>
{
    const apiContext=await request.newContext();
    const apiUtils=new ApiUtils(apiContext,loginPayload);
    response=await apiUtils.createOrder(orderPayload);
})

test('API login Test', async ({ page }) => {
   
    page.addInitScript(value =>{
        window.localStorage.setItem("token",value)
    },response.token);
   const email = "shanthi22r@gmail.com";
   const productName = 'ZARA COAT 3';
   await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator(".card-body");
   

   // Inject token AFTER page loads
//    await page.evaluate((value) => {
//       window.localStorage.setItem("token", value);
//    }, token);

   // // Reload so Angular reads token
   // await page.reload();


   await page.locator("button[routerlink*='myorders']").click();
   // await page.waitForLoadState('networkidle');
   // await page.locator("tbody").waitFor();
   //await expect(page.locator("tbody tr")).toBeVisible();
   const rows = page.locator("tbody tr");
   await expect(rows.first()).toBeVisible();


   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (response.orderID.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(response.orderID.includes(orderIdDetails)).toBeTruthy();

});
