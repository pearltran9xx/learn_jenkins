import { test, expect } from '@playwright/test'
import LOGIN_DATA from '../../src/data/login.json'

test('Login Orange HRM',async ({ page }) => {
    //Login
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.getByPlaceholder('Username').fill(LOGIN_DATA.Username);
    await page.getByPlaceholder('Password').fill(LOGIN_DATA.Password);
    await page.getByRole('button', { name: 'Login' }).click();
    
    await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.context().storageState({ path: 'playwright/.auth/user-hrm.json' });
})