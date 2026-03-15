const{test,expect} =require ('@playwright/test');

test("DemoChildTab test",async({browser})=>
{
 const context=await browser.newContext();
 const page= await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentlink=page.locator("[href*=documents-request]");
  

  const [newPage]=await Promise.all(
  [context.waitForEvent('page'),//in this event page is created-so passed page argument-listen for any new page pending, rejected, fulfilled
  documentlink.click()]
);//new page is opened

const text=await newPage.locator(".red").textContent();
console.log(text);
//output: Please email us at mentor@rahulshettyacademy.com with below template to receive response
//not to output-rahulshettyacademy.com- from above output 
const arrayText=text.split("@");
const domain=arrayText[1].split(" ");
console.log(domain[0]);
await page.locator("#username").fill(domain[0]);
console.log("***************");
await page.locator("#username").textContent();
//Note: TextContent will return value attached to the DOm when page is opened
console.log(await page.locator("#username").inputValue());
// since we entered "rahulshettyacademy.com" dynamically we need to use inputValue
});

test("DemoChildWindow Test",async({page})=>
{
  //const context = await browser.newContext();
  //const page=await context.newPage();
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  const openWindow=page.locator("#openwindow");
  const [newPage1]=await Promise.all([
  page.waitForEvent('popup'), // listen on page for popup
  openWindow.click()           // trigger popup
  ])
  await newPage1.waitForLoadState('domcontentloaded');
  console.log("Child page title:", await newPage1.title());
}
)