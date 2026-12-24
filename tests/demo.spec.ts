import { test, expect } from '@playwright/test';

test('Demotest', async ({ page }) => {

await page.goto('https://xqa.io/practice#google_vignette');

await expect(page).toHaveTitle(/Practice/i);

await page.getByRole('heading', { name: 'Elements' }).click();

await expect(page).toHaveURL('https://xqa.io/practice/text-box');

await expect(page.getByText('Full Name').first()).toBeVisible();

//await page.getByPlaceholder('Full Name').fill('John Doe');

//await page.getByText('Full Name').fill('John Doe');

await page.locator('#userName').fill('John Doe');

await page.locator('#userEmail').fill('akashbr0208@gmail.com');

await page.locator('#currentAddress').fill('123 Main St');

await page.locator('#permanentAddress').fill('456 Elm St');

await page.getByRole('textbox', { name: 'Permanent Address' }).fill('123 Main St');

await page.getByRole('button', { name: 'Submit' }).click();

});