import { test, expect } from '@playwright/test';

test('test upload files @a @b', {tag: ['@c', '@d']} , async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await expect(page.getByRole('button', { name: 'Choose File' })).toBeVisible();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('tests/e2e/uploadFiles.spec.ts');
  await page.locator('#drag-drop-upload').click();
  await page.locator('input[type="file"]').nth(1).setInputFiles('tests/e2e/dataJson.spec.ts');
  
});
test('test upload files', {tag: ['@e', '@f']} , async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.getByText('Swag Labs')).toBeVisible();
  
});