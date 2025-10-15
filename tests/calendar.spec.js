const {test, expect } = require("@playwright/test");
const { waitForDebugger } = require("inspector");

test('Calendar Validation',async({page}) =>
{
    const monthName = '01';
    const date = '20';
    const year = '2028';

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.waitForURL("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page .locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click()
    await page.locator(".react-calendar__navigation__label").click()
    await page.getByText(year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(Number(monthName)-1).click();
    await page.locator("//abbr[text () ='"+date+"']").click();
   
});
 