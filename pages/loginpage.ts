import {Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    get usernameInput() {
        return this.page.getByPlaceholder('Username');
    }

    get passwordInput() {
        return this.page.getByPlaceholder('Password');
    }

    get loginButton() {
        return this.page.getByRole('button', { name: 'Login' });
    }

    async login() {
        await this.usernameInput.fill('Admin');
        await this.passwordInput.fill('admin123');
        await this.loginButton.click();
    }
    async navigateToLoginPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }
    async expectLoginPageElements() {
        await this.page.getByRole('img', { name: 'OrangeHRM' }).waitFor({ state: 'visible' });
        await this.usernameInput.waitFor({ state: 'visible' });
        await this.passwordInput.waitFor({ state: 'visible' });
        await this.loginButton.waitFor({ state: 'visible' });
    }
}