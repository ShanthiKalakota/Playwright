const LoginPage =require ('./LoginPage');
const Dashboardpage =require ('./Dashboardpage');
const CartPage =require ('./CartPage');
const OrderHistoryPage =require ('./OrderHistoryPage');
const OrderReviewPage =require ('./OrderReviewPage');

class POManager{

constructor(page){
    this.page=page;
}
 getLoginPage(){
    return new LoginPage(this.page);
 }
getDashboardPage(){
    return new Dashboardpage(this.page);
}
getCartPage(productName){
    return new CartPage(this.page,productName);
}
getOrderHistoryPage(){
    return new OrderHistoryPage(this.page);
}

getOrderReviewPage(){
    return new OrderReviewPage(this.page);
}
}
module.exports=POManager;