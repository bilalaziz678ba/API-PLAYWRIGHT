import { expect } from '@playwright/test';
import { test } from '../testfixture';
import { PageExtensions as driver} from '../functionaltests/playwrightextensions';

test.describe('Make Appointment UI Flow', () => {

    // test.beforeEach(async ({ MedicalAppLoginPage, page }) => {
    //     await expect(page.locator('h2')).toContainText('Make Appointment');

    // });

    test('Make Appointment Flow', { tag: '@smoke test BA' }, async ({ page, NavigateAppointmentPage}, testInfo) => {
         console.log(`Login to the application using fixture {MedicalAppLoginPage} and navigate to Make Appointment page`);


    await test.step('Fill the information to Make Appointment', async () => {        
        await NavigateAppointmentPage.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
        //await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
        await NavigateAppointmentPage.getByLabel('Facility').selectOption({ index: 2 });
        const optionValue = await NavigateAppointmentPage.getByLabel('Facility').inputValue();
        console.log(`Option value: ${optionValue}`);
        expect(optionValue).toBe('Seoul CURA Healthcare Center');
        let selectedOption = await page.getByLabel('Facility').all();
        let optionlist = []
        for (const option of selectedOption) {

            let optionText = await option.textContent();
            if (optionText && optionText.trim()) {
                optionlist.push(optionText);
            }
        }

            console.log("Option List: " + optionlist);
            await NavigateAppointmentPage.getByLabel('Apply for hospital readmission').check();
            await NavigateAppointmentPage.getByRole('radio', { name: 'Medicaid' }).check();
            await NavigateAppointmentPage.getByRole('textbox', { name: 'Visit Date (Required)' }).fill('2026-06-15');       
            await NavigateAppointmentPage.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
            await NavigateAppointmentPage.getByRole('textbox', { name: 'Visit Date (Required)' }).press('Enter');
            await NavigateAppointmentPage.getByRole('textbox', { name: 'comment' }).click();
            await NavigateAppointmentPage.getByLabel('Comment').fill('This is a test comment.'); 

       });

            await test.step('Submit the Appointment Request', async () => {
            await driver.ClickButtonWhenReady(page, 'Book Appointment', 10);    
            page.locator('h2[contains(text(), "Appointment Confirmation")]').waitFor({ state: 'visible', timeout: 5000 });      
      });


    await test.step('Appointment confirmation and page validation', async () => {
            await expect(page.locator('h2')).toContainText('Appointment Confirmation', { timeout: 5000 });
            await expect(page.getByText('Appointment Confirmation')).toBeVisible();
            await expect(page.getByText('Please be informed that your appointment has been booked as following:')).toBeVisible();
            await expect(page.locator('#facility')).toContainText('Seoul CURA Healthcare Center');
            await expect(page.locator('#facility')).toHaveText(/^[\s\S]{11,}$/);
            await expect(page.locator('#hospital_readmission')).toContainText('Yes');
            await expect(page.locator('#program')).toContainText('Medicaid');
            await expect(page.locator('#visit_date')).toContainText('2026');
            await expect(page.locator('#comment')).toContainText('This is a test comment.');            

      });

    });
    
});