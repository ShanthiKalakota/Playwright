const{test,expect} = require('@playwright/test')


//browser context fixture test
test('BrowserContext playWright Test',async ({browser})=>
{
//async(browser) browser is a fixture to create instance of browser
//chrome - plugins/cookies bydefault -- so to overcome -we use following
//browser.newContext() -- we are saying playwright to start new instance like incognito with fixed properties
//but next some apps will need some cookies without application may not run ...
//then we can inject cookies(send proxy as parameter) into newContext()
//So playwright will open fresh instance with injected cookies

const context= await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginPagePractise/")


// const userName=page.locator('#username');
// const pwd=page.locator("[type='password']");
// const signIn=page.locator('#signInBtn');

// //SElectors--CSS,Xpath
// await userName.fill("rahulshetty");
// await pwd.fill("Learning@830$3mK2");
// await signIn.click();
// console.log(await page.locator("[style*='block']").textContent());
// await expect(page.locator("[style*='block']")).toContainText("Incorrect");
// //await userName.fill("");
// await userName.fill("rahulshettyacademy");
// await pwd.fill("Learning@830$3mK2");
// //await signIn.click();
// await Promise.all([
//   page.waitForURL('**/shop'),
//   signIn.click()
// ]);

// const products=page.locator(".card-body a");
// //await products.first().waitFor();
// await expect(products.first()).toBeVisible();
// console.log(await products.first().textContent());
// console.log(await products.nth(1).textContent());
//});


// ********************************************************************************************8 */
const userName = page.locator('#username');
const pwd = page.locator("[type='password']");
const signIn = page.locator('#signInBtn');
const errorMsg = page.locator("[style*='block']");

// 1️⃣ Test incorrect login
// await userName.fill("rahulshetty");
// await pwd.fill("Learning@830$3mK2");
// await signIn.click();
// await expect(errorMsg).toContainText("Incorrect");

// 2️⃣ Clear previous input and test correct login
await userName.fill("rahulshettyacademy");
await pwd.fill("Learning@830$3mK2");

const modalOkay = page.locator('button', { hasText: 'Okay' });
if (await modalOkay.isVisible()) {
    await modalOkay.click();
  }

// Click sign in
await signIn.click();
// Wait for navigation only on successful login
// await Promise.all([
//   page.waitForURL('**/shop', { timeout: 20000 }),
//   signIn.click()
// ]);




// 3️⃣ Validate products
const products = page.locator(".card-body a");


//await products.first().waitFor({ state: 'visible', timeout: 20000 });
//await expect(products.first()).toBeVisible({ timeout: 20000 });

const count= await products.count();
if (count>0)console.log(await products.first().textContent());
if(count>1)console.log(await products.nth(1).textContent());
});


//Page fixture test
test('Page playWright Test',async ({page})=>
{
await page.goto("https://google.com")
//getTitle assertion
console.log(await page.title());
await expect(page).toHaveTitle("Google");
});
//Note: Byy deafult time out for playwright test is 30 seconds
//Note: For assertion -expect- time out is specified in Playwright.Config.js file


// Playwright.Config.js file -  Test runner file 

// test.only() -- will run only particular test