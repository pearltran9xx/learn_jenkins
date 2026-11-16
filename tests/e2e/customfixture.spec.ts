import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/basefixture';

test('radio site', async ({ page , workerFixture1 , fixture1}) => {
  await page.goto('https://demoqa.com/radio-button');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/demosite/);
  console.log('test radio is using fixture '+fixture1);
  console.log('This is radio test + ' + workerFixture1);
  
});

test('checkbox site', async ({ page }) => {
  await page.goto('https://demoqa.com/checkbox');
  console.log('Check box test is completed!')
});
