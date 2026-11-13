import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

test('test add to cart', async ({ page }) => {
  
  //Login
  const loginPage = new LoginPage(page);
  await loginPage.openApplication();

  await expect(page).toHaveTitle('Swag Labs');

  await loginPage.login('standard_user','secret_sauce');

  await expect(page).toHaveURL(/.*inventory.*/);

  //Add to Cart
  const homePage = new HomePage(page);
  await homePage.backPackAddToCart();

  // await expect(homePage.cartIcon).toHaveText('1');
  await expect(homePage.cartIcon).toHaveCount(1);
  await expect(homePage.backpackRemoveButton).toBeVisible();

  
});
