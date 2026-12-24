import {test, expect }from '@playwright/test';

test('End TO End OrangeHRM test', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await expect(page.getByPlaceholder('Username')).toBeVisible();

  await expect(page.getByRole('img', { name: 'OrangeHRM' })).toBeVisible();

  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 5000 });

await page.getByRole('link',{name:'PIM'}).click();

await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

//add new employee
await page.getByRole('button', { name: 'Add' }).click();

await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

await expect(page.getByText('Employee Full Name')).toBeVisible();

await page.getByRole('textbox',{name : 'First Name'}).fill('Jitesh');

await page.getByPlaceholder('Middle Name').fill('Kumar');

await page.getByRole('textbox',{name : 'Last Name'}).fill('Singh'); 

const employedId = page.locator('.oxd-input-group').filter({ hasText: 'Employee ID' }).locator('.oxd-input.oxd-input--active');

//await employedId.locator('input').fill('2212');

const employeeIdValue = await employedId.inputValue();

console.log('Employee ID:', employeeIdValue);

await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();

await page.getByRole('button', { name: 'Save' }).click();

await expect(page.getByText('Successfully Saved')).toBeVisible({ timeout: 5000 });

//personal details page validation

await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible({ timeout: 5000 });

//Personal Details

// await employedId.locator('input').fill(employeeIdValue);

await employedId.fill(employeeIdValue);

//await page.getByRole('button', { name: 'Search' }).click();

// const employeeRow = page.locator('.oxd-table-card').filter({ hasText: 'employeeIdValue' });

// await expect(employeeRow).toBeVisible();

// await employeeRow.click();

await page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "Driver's License Number"})}).locator('.oxd-input.oxd-input--active');

// await driverLicenseInput.fill('DL123456');

// const driverLicenseValue = await driverLicenseInput.inputValue();

// console.log ('Driver License Number:', driverLicenseValue);

await page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "License Expiry Date"})}).getByPlaceholder('yyyy-dd-mm').fill('2026-22-12');

//alternate approach for calendar input

const calendarInput = page.locator('.oxd-input-group').filter({has:page.locator('label', { hasText: "Date of Birth"})}).getByPlaceholder('yyyy-dd-mm');

await calendarInput.click();

const calendarDropdown = page.locator('.oxd-date-input-calendar');

await calendarDropdown.waitFor({ state: 'visible', timeout: 5000 });

await calendarDropdown.getByText('2026').click();

await calendarDropdown.getByText('1995').click();

await calendarDropdown.getByText('December').click();

await calendarDropdown.getByText('May').click();

await calendarDropdown.getByText('22').click();

await expect(calendarInput).toHaveValue('1995-22-05');


 });