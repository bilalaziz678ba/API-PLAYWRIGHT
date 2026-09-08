import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.route('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', async route => {
        
           const response = await route.fetch()          
           const responsebody = await response.json()
           responsebody.articles[0].title = "This is article test BA5578"
           responsebody.articles[0].description = "This is description BA667"

           await route.fulfill({          
            body: JSON.stringify(responsebody)
           })
           
      })

      await page.goto('https://conduit.bondaracademy.com/')

      test.setTimeout(90_000); 

  })  


  test('has title verify', async ({ page }) => { 

    await page.waitForSelector('.article-preview', {timeout: 9000})

//  const listLocator = await page.locator('.banner').locator('p').all()
//  const textitem = await page.locator('.banner').locator('p').first().textContent()
//  expect(textitem).toContain('A place to learn and practice test automation')
  await expect(page.locator('.navbar-brand')).toHaveText('conduit')
  
  await page.waitForSelector('.article-preview', {timeout: 5000})

  await expect(page.locator('.preview-link').first().locator('h1')).toHaveText('This is article test BA5578')
  await expect(page.locator('.preview-link').first().locator('p')).toHaveText('This is description BA667')

});



