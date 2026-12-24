import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test('HRMS Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await loginPage.login();
});