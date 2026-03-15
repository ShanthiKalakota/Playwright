import{test,expect} from '@playwright/test'
test("Calendar Test",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/seleniumpractise/#/offers");
    //await page.locator("react-date-picker__calendar-button__icon").click();
    const monthNumber="6";
    const date="15";
    const year="2027";
    const expectedValue=[monthNumber,date,year]
    await page.locator("div.react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();
    //Assertions
    
    const values=page.locator("input.react-date-picker__inputGroup__input");
    for(let i=0 ;i<expectedValue.length; ++i){
    
       const actual=await values.nth(i).inputValue();
        expect(actual).toEqual(expectedValue[i]);
    }

});