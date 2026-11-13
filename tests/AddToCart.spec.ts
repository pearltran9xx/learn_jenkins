import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('test add to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openApplication();

  await expect(page).toHaveTitle('Swag Labs');

  await loginPage.login('standard_user','secret_sauce');
  
  await expect(page).toHaveURL(/.*inventory.*/);
  
});
