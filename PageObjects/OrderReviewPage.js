const { test,expect } = require("@playwright/test");

class OrderReviewPage {

    constructor(page) {

        this.page = page;
        this.selectcountry = page.getByPlaceholder('Select Country');
        this.dropdown = page.locator(".ta-results");
        this.dropdowncount = this.dropdown.locator("button");
        this.checkemailID = page.locator(".user__name [type='text']").first();
        this.clickSubmit = page.locator(".action__submit");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }
    async searchCountryandSelect(countryCode, countryName) {

        await this.selectcountry.pressSequentially(countryCode, { delay: 150 });
        await this.dropdown.waitFor();
        await this.dropdowncount
        .filter({ hasText: countryName })
        .first()
        .click();
        // const count=await this.dropdowncount.count();
        // for (let i = 0; i < count; ++i) {
        //     const text = await this.dropdown.locator("button").nth(i).textContent();
        //     if (text.trim() === countryName) {
        //         await dropdown.locator("button").nth(i).click();
        //         break;
        //     }
        // }
    }
    async verifyEmailId(userName) {

        await expect(this.checkemailID).toHaveText(userName);
    }
    async SubmitAndGetOrderId(){
        await this.clickSubmit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }

}
module.exports= OrderReviewPage;