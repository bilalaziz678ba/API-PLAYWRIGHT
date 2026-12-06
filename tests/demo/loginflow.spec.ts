import {test, expect, chromium} from '@playwright/test';



test('Login Flow', {annotation: { type: 'smoke test', description: 'Test the login flow functionality' }}, async ({page, browser, context, browserName}, testInfo) => {

    context.clearCookies();
    context.clearPermissions();

   browser.newContext();
  // browser.newPage();
    console.log(`Browser Name: ${browserName}`);
    console.log(`Browser Version: ${browser.version()}`);


    console.log(`Browser Name: ${browserName}`);
    await page.goto(process.env.TEST_URL!);
    await expect(page.locator('h1')).toContainText('CURA Healthcare Service');
    await expect(page.getByRole('link', { name: 'Make Appointment' })).toBeVisible();
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await page.getByLabel('Username').click();
    await page.getByLabel('Username').fill(process.env.TEST_USER_EMAIL!);
    await page.getByLabel('Password').fill(process.env.TEST_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('h2')).toContainText('Make Appointment');

});

test('Login Flow error handling', {tag: '@smoke test BA'}, async ({page, browserName}, testInfo) => {

    await page.goto(process.env.TEST_URL!);
    await expect(page.locator('h1')).toContainText('CURA Healthcare Service');
    await expect(page.getByRole('link', { name: 'Make Appointment' })).toBeVisible();
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await page.getByLabel('Username').click();
    await page.getByLabel('Username').fill(process.env.TEST_USER_EMAIL!+"invalid");
    await page.getByLabel('Password').fill(process.env.TEST_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();   
    await expect(page.locator("//p[@class='lead text-danger']")).toContainText('Login failed! Please ensure the username and password are valid.');
    await expect(page.getByText('Login failed! Please ensure the username and password are valid.')).toBeVisible();

    //page.frameLocator('iframe[name="cure-form"]').getByRole('button', { name: 'Login' }).click();
    
});

