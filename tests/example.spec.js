// @ts-check
const {test,expect} = require('@playwright/test');
const path = require('path');
const { text } = require('stream/consumers');
test( 'First test', async({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.waitForURL("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator('#userEmail').fill('madu02@gmail.com');
await page.locator('#userPassword').fill('Madumitha@123');
await page.locator('#login').click();
// Wait for products to load
await page.waitForSelector('.card-body h5');
await page.locator('.card-body b').first().waitFor();
const titles = await page.locator('.card-body b').allTextContents();
console.log(titles);
// Add to cart ADIDAS ORIGINAL
const productName = 'ADIDAS ORIGINAL'
const products = await page.locator('.card-body');
const count  = await products.count();
for (let i =0; i < count; ++i)
{
if(await products.nth(i).locator('b').textContent() == productName)
{
  await products.nth(i).locator("text= Add To Cart").click();
  break;
 }
}
await page.locator("[routerlink='/dashboard/cart']").click();
await page.locator("div li").first().waitFor();
const cartItem = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible()
expect(cartItem).toBeTruthy();

await page.locator("text= Checkout").click();
const dropdown1 = await page.locator(".input.ddl").first();
await dropdown1.selectOption({ index:1 });
const dropdown2 = await page.locator(".input.ddl").last();
await dropdown2.selectOption({ index:19 });

await page.locator('.input.txt').nth(1).fill('123');
await page.locator('.input.txt').nth(2).fill('ABC');
await page.locator('.input.txt').nth(3).fill('YES');

await page.locator('[placeholder="Select Country"]').pressSequentially('ind',{delay:100});
const options = page.locator('.ta-results');
await options.waitFor();
const CountOfButton = await options.locator('button').count();
for (let i=0; i< CountOfButton; ++i)
{
  const text = await options.locator('button').nth(i).textContent();
  if(text === " India")
  { 
    await options.locator('button').nth(i).click();
    break;
  }
}
await page.locator("text= Place Order").click();
await expect (page.locator('.hero-primary')).toHaveText("  Thankyou for the order.");
const OrderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();  
console.log(OrderId);
// ORDERS LIST
await page.locator("[routerlink='/dashboard/myorders']").nth(0).click();
const ordertable = await page.locator("[class='table table-bordered table-hover ng-star-inserted']");
await ordertable.waitFor();
const CountId = await ordertable.locator('tbody tr').count();

for (let i=0; i< CountId; ++i){
  const text2 =await ordertable.locator('tbody tr').nth(i).textContent();
  if ((text2 || '').includes((OrderId || '').trim())){
    await ordertable.locator('tbody tr').nth(i).locator('button.btn.btn-primary:has-text("View")').click();
    await page.pause(); 
    break;
  }
}


});





/*test.only('Second test', async ({page})=>
{
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  const text = await page.locator('[class="title"]').nth(1).textContent();
  console.log(text);
  const name = text?.split("Why")[1].split( "?")[0].trim();
  console.log(name);

});
 */