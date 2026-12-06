import { test, expect } from '@playwright/test';
import { PageExtensions } from './playwrightextensions';

test('multiple windows using custom helper', async ({ page }) => {
  const pageHelper = new PageExtensions(page);

  await page.goto('https://the-internet.herokuapp.com/');
  await pageHelper.ClickElementWhenReady('link', 'Multiple Windows');

  await expect(page).toHaveURL(/\/windows$/);
  await pageHelper.VerifyPageheading('Opening a new window');

  const newTab = await pageHelper.clickLinkSwitchToNewTab('Click Here', 10);

  await expect(newTab).toHaveURL(/\/windows\/new$/);
  await expect(newTab.locator('h3')).toHaveText('New Window');

  await page.bringToFront();
  await pageHelper.VerifyPageheading('Opening a new window');
});
