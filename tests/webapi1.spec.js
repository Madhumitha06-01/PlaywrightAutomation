const { test, expect, request } = require('@playwright/test');

const loginPayload = {
  userEmail: 'madu02@gmail.com',
  userPassword: 'Madumitha@123'
};
const orderplayload ={
  country: 'Fiji', 
  productOrderedId: '68a961459320a140fe1ca57a'
};
let orderId;
let token;   // <-- declare globally so both beforeAll and tests can access it

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(
    'https://rahulshettyacademy.com/api/ecom/auth/login',
    {
      data: loginPayload,
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );

  expect(loginResponse.ok()).toBeTruthy();

  const loginResponseJson = await loginResponse.json();
  token = loginResponseJson.token;
  console.log(token);
  //order reponse
  const orderresponse = await apiContext.post(
    'https://rahulshettyacademy.com/api/ecom/order/create-order',
    {
      data: orderplayload,
      headers: {
        'Authorization' : token,
        'Content-type': 'application/json'
      }
    }
  );
  const orderresponsejson = await orderresponse.json();
  console.log(orderresponsejson);
  orderId = orderresponsejson.orders[0];

});

test( 'First test', async({page})=>
{
  await page.addInitScript(value =>{
    window.localStorage.setItem('token',value);
 }, token );
 await page.goto("https://rahulshettyacademy.com/client");
 await page.waitForSelector('.card-body b');
 await page.locator('.card-body b').first().waitFor();
 const titles = await page.locator('.card-body b').allTextContents();
 console.log(titles);
 // ORDERS LIST
    await page.locator("[routerlink='/dashboard/myorders']").nth(0).click();
    const ordertable = await page.locator("[class='table table-bordered table-hover ng-star-inserted']");
    await ordertable.waitFor();
    const CountId = await ordertable.locator('tbody tr').count();

  for (let i=0; i< CountId; ++i){
      const text2 =await ordertable.locator('tbody tr').nth(i).textContent();
      if ((text2 || '').includes((orderId || '').trim())){
        await ordertable.locator('tbody tr').nth(i).locator('button.btn.btn-primary:has-text("View")').click();
        await page.pause(); 
        break;
  }
}

 
});







