const { test, expect } = require('@playwright/test');

class CartPage{

constructor(page,productName){
    this.page=page;
    this.productName=productName;
    this.cartProducts=page.locator("div li").first();
    this.product=page.locator("h3:has-text('"+this.productName+"')");
    this.cartCheckout=page.locator("text=Checkout");
}
async verifyProductisDisplayed(){
    await this.cartProducts.waitFor();
    await expect(this.product).toBeVisible();
}

async Checkout()
{
    await this.cartCheckout.click();
}
}

module.exports=CartPage;