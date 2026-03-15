const { When, Given, Then, setDefaultTimeout } = require("@cucumber/cucumber")
const { test, expect } = require('@playwright/test');
const POManager = require('../../PageObjects/POManager');
const playwright = require('playwright');
setDefaultTimeout(60 * 1000);
//world object
Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

    const loginpage = this.pomanager.getLoginPage();
    await loginpage.goTo();
    this.username = username;
    this.password = password;
    await loginpage.validLogin(this.username, this.password);
});

When('Add {string} to Cart', async function (productName) {
    this.dashboardpage = this.pomanager.getDashboardPage();
    this.productName = productName;
    await this.dashboardpage.searchProductAddCart(this.productName);
    await this.dashboardpage.navigateToCart();
});
Then('Verify {string} is displayed in the Cart', async function (productName) {
    this.cartpage = this.pomanager.getCartPage(productName);
    this.productName = productName;
    await this.cartpage.verifyProductisDisplayed();
    await this.cartpage.Checkout();
});
When('Enter valid details and Place the Order', async function () {
    this.orderReviewPage = this.pomanager.getOrderReviewPage();
    await this.orderReviewPage.searchCountryandSelect("ind", "India");
    await this.orderReviewPage.verifyEmailId(this.username);
    this.orderId = await this.orderReviewPage.SubmitAndGetOrderId();

});
Then('Verify order is present in the OrderHistory', async function () {
    this.orderhistorypage = this.pomanager.getOrderHistoryPage();
    await this.orderhistorypage.searchOrderAndSelect(this.orderId);
    this.orderiddetails = await this.orderhistorypage.getOrderId();
    await expect(this.orderId.includes(this.orderiddetails.trim())).toBeTruthy();

});




// Given('a login to Ecommerce2 application with {string} and {string}',async function (username, password) {
//     await this.page.goto("https://rahulshettyacademy.com/loginPagePractise/")
//     this.userName=this.page.locator('#username');
//     this.pwd=this.page.locator("[type='password']");
//     this.signIn=this.page.locator('#signInBtn');
//     //SElectors--CSS,Xpath
//     this.usrname=username;
//     this.pword=password;
//     await this.userName.fill(this.usrname);
//     await this.pwd.fill(this.pword);
//     await this.signIn.click();
// });


// Then('Verify error message is displayed',async function () {
//    console.log(await this.page.locator("[style*='block']").textContent());
// await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
// });
Given('a login to Ecommerce2 application with {string} and {string}', 
async function (username, password) {

    await this.page.goto("https://rahulshettyacademy.com/loginPagePractise/");

    await this.page.locator('#username').fill(username);
    await this.page.locator("[type='password']").fill(password);
    await this.page.locator('#signInBtn').click();
});

Then('Verify error message is displayed', async function () {

    const error = this.page.locator("[style*='block']");
    await expect(error).toContainText("Incorrect");
});