import { test, expect } from '@playwright/test';

test('test click', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  // Click the get started link.
  await page.getByRole('checkbox').nth(1).dblclick();
  
  await page.getByText('checkbox 1 checkbox').click({
    button: 'right'
  });
  //start select multi options
  await page.locator('.css-15lsz6c-indicatorContainer > .css-8mmkcg').click();
  await page.locator('#react-select-4-option-0').click();
  await page.locator('#react-select-4-option-2').click();

  await page.locator('#react-select-2-input').click();
  await page.getByRole('option', { name: 'Group 2, option 1' }).click();
  await page.locator('#oldSelectMenu').selectOption('1');
  
  //alert
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
});
