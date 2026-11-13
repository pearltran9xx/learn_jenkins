import { test, FrameLocator, expect } from '@playwright/test';

test('test iframe', async ({ page }) => {
  await page.goto('https://jqueryui.com/droppable/');

  // const iframe : FrameLocator = page.frameLocator('');
  const drageMe = page.locator('iframe').contentFrame().locator('#draggable');
  const dropHere = page.locator('iframe').contentFrame().locator('#droppable');
  await drageMe.dragTo(dropHere);

  
});
