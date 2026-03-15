const { test, expect } = require('@playwright/test');
const { customtest } = require('../utils/Test-Base');
const POManager =require('../PageObjects/POManager');
//const dataset = require('../utils/PageorderTestData');
//const dataset=JSON.parse(JSON.stringify(require('../utils/TestData')));
////Above line converting from JSON-->String-->JS Object(starting from right end)


test('@Webst Client App login', async ({ page }) => {
   const pomanager=new POManager(page);
   const loginpage = pomanager.getLoginPage();
   await loginpage.goTo();
   await loginpage.validLogin(dataset.userName, dataset.password);
   const dashboardpage=pomanager.getDashboardPage();
   await dashboardpage.searchProductAddCart(dataset.productName);
   await dashboardpage.navigateToCart();

   //*******cart Page
   //await page.pause();
   const cartpage=pomanager.getCartPage(dataset.productName);
   // const cartpage = new CartPage(page, dataset.productName);
    await cartpage.verifyProductisDisplayed();
    await cartpage.Checkout();

   // //**************OrderReview Page
   const orderReviewPage=pomanager.getOrderReviewPage();
   
   // const orderReviewPage = new OrderReviewPage(page);
    await orderReviewPage.searchCountryandSelect("ind", "India");
    await orderReviewPage.verifyEmailId(dataset.userName);
    const orderId = await orderReviewPage.SubmitAndGetOrderId();

   // //*************order History page
   const orderhistorypage=pomanager.getOrderHistoryPage();
   // const orderhistorypage = new OrderHistoryPage(page);
   await orderhistorypage.searchOrderAndSelect(orderId);
   const orderiddetails = await orderhistorypage.getOrderId();
   await expect(orderId.includes(orderiddetails.trim())).toBeTruthy();

});

customtest('Client App login Test', async ({ page,testdatafororder }) => {
   const pomanager=new POManager(page);
   const loginpage = pomanager.getLoginPage();
   await loginpage.goTo();
   await loginpage.validLogin(testdatafororder.userName, testdatafororder.password);
   const dashboardpage=pomanager.getDashboardPage();
   await dashboardpage.searchProductAddCart(testdatafororder.productName);
   await dashboardpage.navigateToCart();

   //*******cart Page
   //await page.pause();
   const cartpage=pomanager.getCartPage(testdatafororder.productName);
   // const cartpage = new CartPage(page, testdatafororder.productName);
    await cartpage.verifyProductisDisplayed();
    await cartpage.Checkout();
});