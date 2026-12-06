// fixtures.ts
import { test as base, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { AuthClient } from './clients/AuthClient';
type AuthFixtures = {
  PortalLoginPage: Page;
  CRMLoginPage: Page;
  MedicalAppLoginPage: Page;  
  NavigateAppointmentPage: Page;
  token: string;
};

export const test = base.extend<AuthFixtures>({
  PortalLoginPage: async ({ browser, page, context }, use) => {

    context.clearCookies();
    context.clearPermissions();
  
    await browser.newContext();  
    await page.goto(process.env.BASE_URL!, { timeout: 10000 })
    await page.getByText("Sign in").click()
    await page.getByRole('textbox', { name: "Email" }).fill(process.env.USEREMAIL!)
    await page.getByRole('textbox', { name: "Password" }).fill(process.env.PASSWORD!)
    await page.getByRole('button', { name: "Sign in" }).first().click()
    await page.waitForResponse('https://conduit-api.bondaracademy.com/api/tags')
    await use(page);
    await page.close();
    if (test.info().status !== 'passed') {
      test.fail(true, 'Test failed, closing the context');
      await page.context().close();
    }
  },

  MedicalAppLoginPage: async ({ browser, page }, use) => {
    const context = await browser.newContext();
    context.clearCookies();
    context.clearPermissions();
  
   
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
    await use(page);
    await page.close();
  },

  NavigateAppointmentPage: async ({ MedicalAppLoginPage, page }, use) => {
         await expect(page.locator('h2')).toContainText('Make Appointment');
         await use(page);
         await page.close();
  },

  CRMLoginPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(process.env.BASE_URL!, { timeout: 10000 })
    await page.getByText("Sign in").click()
    await page.getByRole('textbox', { name: "Email" }).fill(process.env.USEREMAIL!)
    await page.getByRole('textbox', { name: "Password" }).fill(process.env.PASSWORD!)
    await page.getByRole('button', { name: "Sign in" }).first().click()
    await page.waitForResponse('https://conduit-api.bondaracademy.com/api/tags')

   // await use(page);
    await context.close();
  }, 

    token: async ({ request }, use) => {
    const authClient = new AuthClient(request);
    const response = await authClient.createToken();
    expect(response.status()).toBe(200);
    //const { token } = TokenSchema.parse(await response.json());
     const  token  = await response.json();
     const accessToken = token.user.token;
    await use(accessToken);
  },


});