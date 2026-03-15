class Dashboardpage {

    constructor(page) {

        this.page=page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b")
        this.cart = page.locator("[routerlink*='cart']")



    }

    async searchProductAddCart(productName) {
        const titles = await this.productsText.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if ((await this.products.nth(i).locator("b").textContent()).trim() === productName) {
                //add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }



    async navigateToCart() {
        
        await this.cart.click();
         // SPA-friendly wait: wait until hash includes 'cart'
    // await this.page.waitForFunction(() => window.location.hash.includes('cart'), null, { timeout: 10000 });

    // // Wait until at least one cart section is attached to DOM and visible
    // const cartSection = this.page.locator('.cartSection').first();
    // await cartSection.waitFor({ state: 'visible', timeout: 30000 });
     
    }

   

}

module.exports=Dashboardpage;











