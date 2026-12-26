// import { test, expect} from '@playwright/test';

// test("Locator practice", async ({page}) => {

// await page.goto('https://www.saucedemo.com/');

// await expect(page).toHaveTitle('Swag Labs');

// // console.log('Hello World');

// // await expect(page.getByText('Swag Labs')).toBeVisible();

// // await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');

// // await page.getByRole('textbox', {name: 'Password'}).fill('secret_sauce');

// // await page.getByRole('button', {name: 'Login'}).click();

// // await page.getByPlaceholder('Username').fill('standard_user'); 

// // await page.getByPlaceholder('Password').fill('secret_sauce');

// // await page.getByRole('button', {name: 'Login'}).click();

// await page.locator('[data-test="username"]').fill('standard_user');

// await page.locator('[data-test="password"]').fill('secret_sauce');

// await page.locator('[data-test="login-button"]').click();

// //await page.locator('input.submit-button').click();

// await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

// //await expect(page.locator('[data-test="product_sort_container"]')).toBeVisible();

// await expect(page.locator('.title')).toHaveText('Products');

// await expect(page.locator('.title')).filter({hasText: 'Products'}).toBeVisible();

// });

// // test("Locator practice 2", async ({page}) => {

// // await page.goto('https://www.facebook.com/');

// // await expect(page).toHaveTitle('Facebook');

// // await page.getByRole('textbox', {name: 'Email address or mobile number'}).fill('9999999999');

// // await page.getByRole('textbox', {name: 'Password'}).fill('Test@#123456');

// // await page.getByRole('button', {name: 'Log In'}).click();

// // });
