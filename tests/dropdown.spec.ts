// import {test , expect} from '@playwright/test';

// test ('dropdown', async ({page}) => {

// await page.goto('https://letcode.in/dropdowns/');

// await page.waitForTimeout(5000);

// //await expect(page.getByRole('heading', {name: 'Dropdown' })).click();

// await expect(page.getByText("Select your super hero's")).toBeVisible();

// await page.locator('#fruits').click();

// await page.locator('#fruits').selectOption('2');

// await expect(page.getByText('You have selected Orange')).toBeVisible();

// console.log(await page.locator('#fruits').inputValue());

// //await page.locator('#fruits').selectOption({label: 'Orange'});

// //await expect(page.locator('#fruits').locator('Option')).toHaveText(['Orange']);

// await page.locator('#superheros').click();

// await page.locator('#superheros').count();

// console.log(await page.locator('#superheros').count());

// //const options = await page.locator('#superheros option').allTextContents();

// //console.log(options);

// await page.locator('#superheros').selectOption({index: 2});///,'3','4','7']);

// await page.waitForTimeout(5000);

// await expect(page.getByText('You have selected The Avengers')); ///, Batman, Batwoman, Captain Marvel')).toBeVisible();

// });

// test ('Select the last programming language and print all the options', async ({page}) => {

// await page.goto('https://letcode.in/dropdowns/');

// await page.locator('#lang').click();

// const options = await page.locator('#lang option').allTextContents();

// console.log(options);

// await page.locator('#lang').count();

// console.log(await page.locator('#lang').count());

// await page.locator('#lang').selectOption({index: options.length - 1});

// await page.waitForTimeout(5000);

// await page.locator('#country').click();

// const countryOptions = await page.locator('#country option').allTextContents();

// console.log(countryOptions);

// await page.locator('#country').count();

// console.log(await page.locator('#country').count());

// await page.locator('#country').nth(4).textContent();

// console.log(await page.locator('#country').nth(4).textContent());

// await expect(page.getByText('Colombia')).toBeVisible();



// });
