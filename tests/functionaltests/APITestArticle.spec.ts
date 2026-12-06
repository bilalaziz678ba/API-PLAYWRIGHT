import { test, expect } from '@playwright/test';
import {AuthClient} from '../clients/AuthClient'

let accessToken: string;

test('API Get Articles', async ({ request}) => {

    const response = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=2&offset=0');

  // Verify the response status code is 200
    expect(response.status()).toBe(200);
  
  // Alternative built-in assertion to check if status is in the 200-299 range
    expect(response.ok()).toBeTruthy();

  // Parse and use the JSON response body
      const body = await response.json();
      console.log(body);
      console.log("responsebody.articles[0].title: " + body.articles[0].title)
      console.log("responsebody.articles[1].title: " + body.articles[1].title)
      console.log("responsebody.articles[1].description: " + body.articles[1].description)
 
      })

   test('API Login and Post Article', async ({ request}) => {

    let accesstoken: string = '';

    await test.step('Login to the application and get access token', async () => {

      

     const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
      data: {        
      user : {email: "testabc66@test.com", password: "strong123"}
       
            }
      })
          const responsbody = await response.json() 

       
           accesstoken = responsbody.user.token    
      
  
  // Alternative built-in assertion to check if status is in the 200-299 range
          expect(response.ok()).toBeTruthy();
          console.log(responsbody);
          console.log(accesstoken);

  });

   await test.step('Create Article using access token', async () => {

        const responsearticle = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
      headers: {
        'Authorization': `Token ${accesstoken}`
      },
      data: {
        article: {
          title: "My Article 123422",
          description: "This is a test article 1234",
          body: "This is the body of the test article 1234"
        }
      }
    })

    const responsAbody = await responsearticle.json()
    console.log(responsAbody);
 
      });

   


test('API Get Products', async ({ request}) => {

    const response = await request.get('https://dummyjson.com/products');

  // Verify the response status code is 200
  expect(response.status()).toBe(200);
  
  // Alternative built-in assertion to check if status is in the 200-299 range
  expect(response.ok()).toBeTruthy();

  // Parse and use the JSON response body
  const responsebody = await response.json();

   console.log("Response Body: " + JSON.stringify(responsebody));
   console.log("Product 1 Title: " + responsebody.products[0].title);
   console.log("Review 1 Comment: " + responsebody.products[6].reviews[0].comment);

})

test.describe('API Get Products with Query Parameters', () => {

test('API Post login', async ({ request}) => {

    const response = await request.post('https://dummyjson.com//auth/login', {
      data: {
        username: "emilys",
        password: "emilyspass"
      }
    });

  // Verify the response status code is 200
  expect(response.status()).toBe(200);
  
  // Alternative built-in assertion to check if status is in the 200-299 range
  expect(response.ok()).toBeTruthy();

  // Parse and use the JSON response body
  const responsebody = await response.json();

   console.log("Response Body: " + JSON.stringify(responsebody));
   console.log("Token: " + responsebody.accessToken);
  accessToken = responsebody.accessToken;

})

test('API Get Authenticated Products', async ({ request}) => {

    //accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMiLCJlbWFpbCI6ImVtaWx5LmpvaG5zb25AeC5kdW1teWpzb24uY29tIiwiZmlyc3ROYW1lIjoiRW1pbHkiLCJsYXN0TmFtZSI6IkpvaG5zb24iLCJnZW5kZXIiOiJmZW1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL2VtaWx5cy8xMjgiLCJpYXQiOjE3OTE4MDk0NDMsImV4cCI6MTc5MTgxMzA0M30.c2f9A-D2KXOqh8XkWvo8fEU-clxytH1Zf9IFc1j0UZc";
    const response = await request.get('https://dummyjson.com/auth/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

  // Verify the response status code is 200
  expect(response.status()).toBe(200);
  
  // Alternative built-in assertion to check if status is in the 200-299 range
  expect(response.ok()).toBeTruthy();

  // Parse and use the JSON response body
  const responsebody = await response.json();

   console.log("Response Body: " + JSON.stringify(responsebody));
   console.log("User ID: " + responsebody.id);
   console.log("User Email: " + responsebody.email);

})

})



});