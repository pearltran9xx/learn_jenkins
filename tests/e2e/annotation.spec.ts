import { test, expect } from '@playwright/test';

test('test' ,{
  tag : '@UI',
  annotation: [
    {
    type : 'issue',
    description : 'Jira link: google.com' 
    },
    {
      type : 'User story',
      description : 'For BA'
    },
],
}, async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await expect(page.getByRole('link', { name: 'Elements' })).toBeVisible();
  await expect(page.locator('#root')).toContainText('Elements');
  await expect(page).toHaveScreenshot();
  
});

