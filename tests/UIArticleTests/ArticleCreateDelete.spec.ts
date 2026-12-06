import { test, expect } from '@playwright/test';
import tags from './UItestData/test.json';


test.beforeEach(async ({page}) => {
    await page.route('*/**/api/tags', async route => {                  
            await route.fulfill({
            body: JSON.stringify(tags)
          
          })
    })   
  })


  test('has title', async ({ page }) => {    
       await page.goto('https://conduit.bondaracademy.com/', {timeout:20000})
       await page.getByText("Sign in").click()
       await page.getByRole('textbox', {name: "Email"}).fill('testabc66@test.com')
       await page.getByRole('textbox', {name: "Password"}).fill('strong123')
       await page.getByRole('button', {name: "Sign in"}).first().click()

      test.setTimeout(20_000); 


  });