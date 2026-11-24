import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await expect(page.locator('h1')).toHaveText('Welcome to the-internet');
  await page.getByRole('searchbox', { name: 'Filter examples' }).pressSequentially('Test Type Keyword');
  await page.getByRole('searchbox', { name: 'Filter examples' }).fill('Test Type OK edit');
});