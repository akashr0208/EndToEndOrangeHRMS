import {test , expect} from '@playwright/test';

test ('dropdown', async ({page}) => {

await page.goto('https://letcode.in/dropdowns/');

await page.waitForTimeout(5000);

 

// await expect(page.getByRole('heading', {name: 'Discover the best food & drinks in your city'})).toBeVisible();

// await page.getByRole('button', {name: 'Log in'}).click();

// await expect(page.getByRole('heading', {name: 'Log in to Zomato'})).toBeVisible();

// await page.getByPlaceholder('Enter your email or mobile number').fill('1234567890');

})