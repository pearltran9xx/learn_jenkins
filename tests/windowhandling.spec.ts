import { test, expect } from '@playwright/test';

test('test window', async ({ page , context}) => {
  await page.goto('https://demoqa.com/browser-windows');
  await expect(page).toHaveTitle('demosite');

  //CodeGen
  // const page1Promise = page.waitForEvent('popup');
  // await page.getByRole('button', { name: 'New Tab' }).click();
  // const page1 = await page1Promise;

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('button', { name: 'New Tab' }).click(),
  ]);

  await expect(newPage.getByRole('heading', { name: 'This is a sample page' })).toHaveText('This is a sample page');
  
});
