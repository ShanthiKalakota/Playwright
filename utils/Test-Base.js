//const { test:base } = require('@playwright/test');
//or
const base  = require('@playwright/test');


// exports.customtest=base.extend(
//     {
//         testdatafororder :async({},use)=>{
//     const testdatafororder={
//         userName : "shanthi22r@gmail.com",
//         productName : "ZARA COAT 3",
//         password : "Welcome@123",
//     };
//     await use(testdatafororder);
//     }
// })

exports.customtest=base.test.extend(
    {
        
    testdatafororder:{
        userName : "shanthi22r@gmail.com",
        productName : "ZARA COAT 3",
        password : "Welcome@123",
    }
   
})