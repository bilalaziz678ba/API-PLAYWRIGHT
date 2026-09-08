// import { test as setup } from '@playwright/test';




// const authfile = '.auth/user.json'

// setup('authentication', async({page}) => {   

//     if (!process.env.BASE_URL)
//         throw new Error('BASE_URL is not defined — check your .env file or CI variables');

//        await page.goto(process.env.BASE_URL!, {timeout:10000})
//        await page.getByText("Sign in").click()
//        await page.getByRole('textbox', {name: "Email"}).fill(process.env.USEREMAIL!)
//        await page.getByRole('textbox', {name: "Password"}).fill(process.env.PASSWORD!)
//        await page.getByRole('button', {name: "Sign in"}).first().click()

//         await page.waitForResponse('https://conduit-api.bondaracademy.com/api/tags')
//         await page.context().storageState({path: authfile})

      
//        //'testabc66@test.com

// })