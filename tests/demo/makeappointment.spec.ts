import { expect } from '@playwright/test';
import { test } from '../testfixture';

test.describe('Make Appointment Flow', () => {

    test.beforeEach(async ({ MedicalAppLoginPage, page }) => {
        await expect(page.locator('h2')).toContainText('Make Appointment');

    });

    test('Make Appointment Flow', { tag: '@smoke test BA' }, async ({ page }, testInfo) => {
        await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
        await page.getByLabel('Facility').selectOption({ index: 2 });
        const optionValue = await page.getByLabel('Facility').inputValue();
        console.log(`Option value: ${optionValue}`);
        expect(optionValue).toBe('Seoul CURA Healthcare Center');
        let selectedOption = await page.getByLabel('Facility').all();
        let optionlist = []
        for (const option of selectedOption) {

            let optionText = await option.textContent();
            if (optionText) {
                optionlist.push(optionText);
            }
        }

        console.log("Option List: " + optionlist);

        await page.getByLabel('Apply for hospital readmission').check();
        await page.getByRole('radio', { name: 'Medicaid' }).check();
        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).fill('2026-06-15');
        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).press('Enter');
        await page.getByLabel('Comment').fill('This is a test comment.');
        await page.getByRole('button', { name: 'Book Appointment' }).click(({ timeout: 5000 }));
        await expect(page.locator('h2')).toContainText('Appointment Confirmation', { timeout: 5000 });
        expect(page.getByText('Appointment Confirmation')).toBeVisible();
    });
});