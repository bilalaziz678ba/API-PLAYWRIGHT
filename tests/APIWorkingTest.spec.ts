import { expect } from '@playwright/test';
import tags from '../test-data/test.json'
import { test } from './testfixture';

test.beforeEach(async ({page}) => {
    await page.route('*/**/api/tags', async route => {                  
            await route.fulfill({
            body: JSON.stringify(tags)
          
          })
    })   

    // await page.route('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', async route => {
        
    //        const response = await route.fetch()          
    //        const responsebody = await response.json()
    //        responsebody.articles[0].title = "This is article test BA Playwright"
    //        responsebody.articles[0].description = "This is description BA Playwright"

    //        await route.fulfill({
    //         response,
    //         body: JSON.stringify(responsebody)
    //        })
           
    //   })
      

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

test('delete article', async ({ page, request }) => { 
  const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
      data: {        
  user : {email: "testabc66@test.com", password: "strong123"}
       
  }
    })

      const responsbody = await response.json() 
      const accesstoken = responsbody.user.token    
      

       const article = await request.post('https://conduit-api.bondaracademy.com/api/articles/',  {                
          
        "data": {           
         "article": { "title": "Playwright Auto",
        "description": "Playwright Test abc",
        "body": "test456 Playwright BA125",
        "tagList": []       
        }
      },
        
        headers: {           
                 Authorization: `Token ${accesstoken}`        
               }
  })

      expect(article.status()).toEqual(201)
      test.setTimeout(20_000); 
      const ename = 'Delete Article'   
      const linka = await page.getByText("Global Feed12").isVisible()
      if (!linka)
        page.getByText("Global Feed").click()     

      const textitem = await page.locator('.preview-link h1').first().textContent()
      const taga =  await page.locator('.preview-link h1').first().evaluate(a=>a.tagName.toLowerCase())
      if (taga.includes("h1"))
      {        
        expect(textitem).toContain('Playwright Auto')
        console.log('it is heading tag abc: ', taga); 
      }
      await page.getByText("Playwright Auto").first().click()
      await page.getByRole('button', {name: `${ename}`}).first().click()  
      expect(await page.locator('.preview-link h1').first().textContent()).not.toContain('Playwright Auto')  
      
       console.log('BASE_URL:', process.env.BASE_URL);
       console.log('USERNAME:', process.env.USEREMAIL);
       console.log('PASSWORD:', process.env.PASSWORD);
        console.log('it is heading tag: ', taga);
  
  })







