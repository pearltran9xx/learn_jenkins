import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await expect(page.getByRole('link', { name: 'Elements' })).toBeVisible();
  await expect(page.locator('#root')).toContainText('Elements');
  
});