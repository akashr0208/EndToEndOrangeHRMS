import {test, expect} from '@playwright/test';

test('Frame Test', async({page}) => {

await page.goto('https://letcode.in/frame');

await expect(page.getByText("Let's go for a frame practice 😉")).toBeVisible();

const frame = page.frameLocator('#firstFr');

await frame.getByPlaceholder('Enter name').fill('John Doe');    

await expect(frame.getByPlaceholder('Enter name')).toHaveValue('John Doe');

await frame.getByPlaceholder('Enter email').fill('test@test.com');

await expect(frame.getByPlaceholder('Enter email')).toHaveValue('test@test.com');

const Frame1 = frame.frameLocator("[src='/innerframe']");

await Frame1.getByPlaceholder('Enter email').fill('check@test.com');

console.log('Frame Test completed successfully');

await expect(Frame1.getByPlaceholder('Enter email')).toHaveValue('check@test.com');

console.log('Frame Test completed successfully');

});
