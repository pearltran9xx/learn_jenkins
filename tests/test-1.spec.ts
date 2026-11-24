import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await expect(page.getByRole('button', { name: 'Choose File' })).toBeVisible();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('hover.spec.ts');
  await page.locator('#drag-drop-upload').click();
  await page.locator('input[type="file"]').nth(1).setInputFiles('dataJson.spec.ts');
  await page.pause();
});