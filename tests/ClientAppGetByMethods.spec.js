import {test,expect} from '@playwright/test'

test("GetByMethods Test",async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("shanthi22r@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Welcome@123");
    await page.getByRole("button",{name:'login'}).click();

    //After clicking on Login
    await page.waitForLoadState("networkidle");
    await page.locator("div.card-body").first().waitFor();
    const products=await page.locator("div.card-body").allTextContents();
    console.log(products);
    await page.locator("div.card-body").filter({hasText:'ADIDAS ORIGINAL'}).getByRole("button").nth(1).click();
    //await page.pause();
    await page.getByRole("Listitem").getByRole("button",{name:"Cart"}).click();

    //After clicking on cart Btn
    //await page.waitForLoadState("networkidle");
    await page.locator("div li").first().waitFor();
    await expect(page.getByRole('heading', { name: 'ADIDAS ORIGINAL' })).toBeVisible();


    await page.getByRole("button",{name:"Checkout"}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button",{name:"India"}).nth(1).click();

    await page.getByText("PLACE ORDER").click();




});