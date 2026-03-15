const{test,expect} = require('@playwright/test');

test("UIDropodwn Test", async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginPagePractise/");
    
    const userName=page.locator('#username');
    const pwd=page.locator("[type='password']");
    const signIn=page.locator('#signInBtn');
    const dropDown=(await page).locator('select.form-control');
    await userName.fill("rahulshettyacademy");
    await pwd.fill("Learning@830$3mK2");
    await dropDown.selectOption("consult");
    //await page.pause();

    await page.locator(".radiotextsty").nth(1).click();
    await page.locator("#okayBtn").click();
    //await page.pause();
    /////Assertions
    console.log(await page.locator(".radiotextsty").nth(1).isChecked());
    await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
    await page.locator("#terms").check();
    await expect(page.locator("#terms")).toBeChecked();
    expect(await page.locator("#terms").isChecked()).toBeTruthy();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    //////Blinking link/////////////////////////
    await expect(page.locator("[href*=documents-request]")).toHaveAttribute("class","blinkingText");




})