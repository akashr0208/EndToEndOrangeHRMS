import { test, expect } from '@playwright/test';

test('Action and Assertion Practice', async ({page}) =>{

await page.goto('https://xqa.io/practice');

await expect(page).toHaveTitle(/Practice Exercises/);

//await expect(page.locator('h1')).toHaveText("Welcome to the Practice Area");

});