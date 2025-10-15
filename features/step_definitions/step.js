const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

setDefaultTimeout(60 * 1000); // 60 seconds timeout for each step

let browser, context, page;

// ================== GIVEN ==================
Given('I login into the application using {string} and {string}', async function (username, password) {
    browser = await chromium.launch({ headless: false }); // set true for silent run
    context = await browser.newContext();
    page = await context.newPage();

    console.log(" Navigating to app...");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(username);
    await page.locator("#userPassword").fill(password);
    await page.locator("[value='Login']").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    console.log("Logged in successfully!");
});

// ================== WHEN ==================
When('I try to view another user\'s order', async function () {
    console.log(" Setting up route interception...");

    // Route interception should be BEFORE the click event
    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => {
            console.log(" Intercepting API request...");
            route.continue({
                url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6'
            });
        }
    );

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("button:has-text('View')").first().click();
    await page.waitForTimeout(2000); // small wait for the DOM to update
    console.log(" Tried viewing unauthorized order...");
});

// ================== THEN ==================
Then('I should see the message {string}', async function (expectedText) {
    await page.waitForTimeout(2000);

    const allTexts = await page.locator("p").allTextContents();
    console.log(" All <p> tags text found:", allTexts);

    const actualText = (await page.locator("p").last().textContent()).trim();
    console.log(" Actual text on page:", actualText);

    if (actualText !== expectedText) {
        await page.screenshot({ path: 'error_screenshot.png', fullPage: true });
        await browser.close();
        throw new Error(` Expected "${expectedText}" but got "${actualText}"`);
    }

    console.log("Test passed successfully!");
    await browser.close();
});
