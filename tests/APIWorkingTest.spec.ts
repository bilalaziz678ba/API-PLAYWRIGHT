import { expect } from '@playwright/test';
import tags from '../test-data/test.json'
import { test } from './testfixture';
import {buildArticle} from '../test-data/articleBuilder'
import { AuthClient } from './clients/AuthClient';


test.beforeEach(async ({page}) => {
    await page.route('*/**/api/tags', async route => {                  
            await route.fulfill({
            body: JSON.stringify(tags)
          
          })
    })   

    await page.route('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', async route => {

           const response = await route.fetch()
           const responsebody = await response.json()
           responsebody.articles[0].title = "This is article test BA Playwright"
           responsebody.articles[0].description = "This is description BA Playwright"

           await route.fulfill({
            response,
            body: JSON.stringify(responsebody)
           })

      })
      

       await page.goto('https://conduit.bondaracademy.com/', {timeout:20000})
      //  await page.getByText("Sign in").click()
      //  await page.getByRole('textbox', {name: "Email"}).fill('testabc66@test.com')
      //  await page.getByRole('textbox', {name: "Password"}).fill('strong123')
      //  await page.getByRole('button', {name: "Sign in"}).first().click()

      // test.setTimeout(20_000); 
  })  
  

test('admin can access settings', async ({ PortalLoginPage }) => {
  //await PortalLoginPage.goto('/settings');
  await expect(PortalLoginPage.getByText('conduit')).toBeVisible();
});

// test('standard user cannot access settings', async ({ CRMLoginPage }) => {
//   await CRMLoginPage.goto('/settings');
//   await expect(CRMLoginPage.getByText('Access Denied')).toBeVisible();
// });




test('has title', async ({ page }) => { 

  //test.setTimeout(20_000); 

//  const listLocator = await page.locator('.banner').locator('p').all()
//  const textitem = await page.locator('.banner').locator('p').first().textContent()
//  expect(textitem).toContain('A place to learn and practice test automation')
  await expect(page.locator('.navbar-brand')).toHaveText('conduit')
  await expect(page.locator('.banner').locator('p').first()).toHaveText('A place to learn and practice test automation.',{timeout: 5000})

  await expect(page.locator('.preview-link').first().locator('h1')).toHaveText('This is article test BA Playwright')
  await expect(page.locator('.preview-link').first().locator('p')).toHaveText('This is description BA Playwright')

});

test('Create and Delete Article using API GET and POST methods', async ({ request, token }) => {
  test.setTimeout(20_000);
  let accessToken: string = token;
  let articleSlug: string='';

  console.log("Access token: " + token);

await test.step('Create Article using API POST method', async () => {

  const payload = buildArticle();  
  const articleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: payload,
    headers: {
      Authorization: `Token ${accessToken}`
    }
  });
  expect(articleResponse.status()).toBe(201);
  const articleData = await articleResponse.json();
  articleSlug = articleData.article.slug;

    });

  await test.step('Delete Article using API DELETE method', async () => {

  const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`, {
    headers: {
      Authorization: `Token ${accessToken}`
    }
  });
  expect(deleteResponse.status()).toBe(204);      
    
  
  });

});







