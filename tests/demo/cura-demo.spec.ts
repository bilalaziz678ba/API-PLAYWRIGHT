import { test, expect } from '@playwright/test';
import { AppProvider, AppType, AppLaunchMode } from 'power-platform-playwright-toolkit';

const APP_URL = 'https://katalon-demo-cura.herokuapp.com/';
const VALID_USERNAME = 'John Doe';
const VALID_PASSWORD = 'ThisIsNotAPassword';

test.describe('CURA Healthcare demo app', () => {
  test('Positive: valid login opens the appointment form', async ({ page }) => {
    
    
    await page.goto(APP_URL);

   
    await expect(page.locator('h1')).toContainText('CURA Healthcare Service');

    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    await page.getByLabel('Username').fill(VALID_USERNAME);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('h2')).toContainText('Make Appointment');
    await expect(page.getByLabel('Facility')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Book Appointment' })).toBeVisible();
  });

  test('Negative: invalid credentials show login error', async ({ page }) => {
    await page.goto(APP_URL);
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    await page.getByLabel('Username').fill(VALID_USERNAME);
    await page.getByLabel('Password').fill('WrongPassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('p.lead.text-danger')).toContainText(
      'Login failed! Please ensure the username and password are valid.'
    );
    await expect(
      page.getByText('Login failed! Please ensure the username and password are valid.')
    ).toBeVisible();
  });
});
