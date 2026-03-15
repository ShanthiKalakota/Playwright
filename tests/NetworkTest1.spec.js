const { test, expect,request } = require('@playwright/test');
const{ApiUtils}=require('../utils/ApiUtils');


const loginPayload={userEmail:"shanthi22r@gmail.com",userPassword:"Welcome@123"};
const orderPayload={"orders":[{country:"India",productOrderedId:"6960ea76c941646b7a8b3dd5"}]};

let response;
let fakePayloadOrders={data:[],message:"No orders"};

test.beforeAll( async()=>
{
    const apiContext=await request.newContext();
    const apiUtils=new ApiUtils(apiContext,loginPayload);
    response=await apiUtils.createOrder(orderPayload);
})

test('NetworkRequestFake Test', async({page}) => {
   
    page.addInitScript(value =>{
        window.localStorage.setItem("token",value)
    },response.token);
   const email = "shanthi22r@gmail.com";
   const productName = 'ZARA COAT 3';
   await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator(".card-body");

   //https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/699cbab0bab2bcf4cba0f220
   await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
      async route=>
      {
         const response =await page.request.fetch(route.request());
         let body=JSON.stringify(fakePayloadOrders);
         route.fulfill(
            {response,body,

            });
     
   })
   await page.locator("button[routerlink*='myorders']").click();
   await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
   console.log(await page.locator(".mt-4").textContent());
   
   console.log("***********successful************")


  
});
