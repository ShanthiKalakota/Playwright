const { test, expect } = require('@playwright/test');

class OrderHistoryPage {

    constructor(page) {
        this.page = page;
        this.myOrders = page.locator("button[routerlink*='myorders']");
        this.waitfor = page.locator("tbody");
        this.orderIdDetails = page.locator(".col-text");
    }

    async searchOrderAndSelect(orderid) {
        await this.myOrders.click();
        await this.waitfor.waitFor();
        const rows = await this.page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderid.includes(rowOrderId.trim())) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }

    }

    async getOrderId(){

        return await  this.orderIdDetails.textContent();
        
    }
}

module.exports=OrderHistoryPage;