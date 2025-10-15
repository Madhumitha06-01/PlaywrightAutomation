
const {test,expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill('madu02@gmail.com');
    await page.locator('#userPassword').fill('Madumitha@123');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:  'state.json'}); // get data from network storage in json formate and use this skip login again on new browserpage
    webContext= await browser.newContext({storageState:'state.json'});


})
test( 'First test', async()=>
{

// Wait for products to load
    const page = await webContext.newPage(); // open new browser with new page get (inject) token  from storage 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.waitForSelector('.card-body h5');
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);

});







