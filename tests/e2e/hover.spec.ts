import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');
  await page.getByRole('img', { name: 'User Avatar' }).first().hover();
  await expect(page.locator('#content')).toContainText('user1');
  console.log('nothing - again2 from branch');
});