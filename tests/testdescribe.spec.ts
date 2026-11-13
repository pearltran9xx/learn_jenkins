import { test, expect } from '@playwright/test';

test.describe('Date Picker and Dropdown', () => {
  test('Test Date Picker', async ({ page }) => {
  // 1. navigate to download website
  await page.goto('https://demoqa.com/date-picker', { waitUntil: 'domcontentloaded'});
  await expect(page).toHaveTitle('demosite');

  
  const datePicker = page.locator('#datePickerMonthYearInput');
  await expect(datePicker).toBeVisible();

  await datePicker.fill('11/04/2026');
  await datePicker.press('Enter');

  await expect(datePicker).toHaveValue('11/04/2026');
  
  const selectedDate : string = await datePicker.inputValue()
  console.log('Date entered is '+ selectedDate)
  
  });

  test.fixme('Download file', async ({ page }) => {
    // 1. navigate to download website
    await page.goto('https://orangehrm.com/30-day-free-trial', {waitUntil: 'domcontentloaded'});
    await expect(page).toHaveTitle('Sign up for OrangeHRM Free Trial | OrangeHRM');

    const countryDropdown = page.locator('#Form_getForm_Country');
    await expect(countryDropdown).toBeVisible();

    //Select Australia
    await countryDropdown.selectOption({label : "Australia"});
    await expect(countryDropdown).toHaveValue('Australia');

  });
});

