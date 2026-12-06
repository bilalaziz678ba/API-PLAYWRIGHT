import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add new article flow', async ({ page }) => {
  const articleTitle = `Automation Article ${faker.number.int({ min: 1000, max: 99999 })}`;
  const articleDescription = `Description for ${faker.company.name()}`;
  const articleText = `This is generated article text for ${faker.lorem.sentence()}.\n\n${faker.lorem.paragraphs(2)}`;

  await page.context().clearCookies();
  await page.goto('https://conduit.bondaracademy.com/');
  await expect(page.locator('.navbar-brand')).toHaveText('conduit');

  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testabc66@test.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('strong123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();
  await page.getByRole('link', { name: 'New Article' }).click();

  await page.locator('input[placeholder*="Title"], input[placeholder*="title"]').first().fill(articleTitle);
  await page.locator('input[placeholder*="summary"], input[placeholder*="Summary"], input[placeholder*="description"]').first().fill(articleDescription);
  await page.locator('textarea[placeholder*="article"], textarea[placeholder*="Write"], textarea').first().fill(articleText);

  await page.getByRole('button', { name: 'Publish Article' }).click();

  await expect(page.locator('h1')).toContainText(articleTitle);

  await page.getByRole('link', { name: 'Settings' }).click();
  await page.getByRole('link', { name: 'Or click here to logout' }).click();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
});
