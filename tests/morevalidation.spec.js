const {test, expect} =require('@playwright/test')

test('Validation',async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.waitForURL('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    await page.locator('#confirmbtn').click();
    page.on('dialog',dialog=> dialog.accept());
    await page .locator('#mousehover').hover();
    await page.getByText ('Top').click();
    await page.pause();

});

