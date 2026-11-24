import { test, expect } from '@playwright/test';
import loginDatas from '../../src/data/login.json'
test('test', async ({ page }) => {
  for (const loginData of loginDatas){
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill(loginData.Username);
    await page.locator('[data-test="password"]').fill(loginData.Password);
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toContainText('Remove');
    // await page.pause();
  }
});
