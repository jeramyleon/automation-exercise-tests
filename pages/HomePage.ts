import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly signupLoginLink: Locator;
    readonly deleteAccountLink: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.signupLoginLink = page.getByRole('link', {
            name: 'Signup / Login'
        });

        this.deleteAccountLink = page.getByRole('link', {
            name: 'Delete Account'
        })

        this.logoutLink = page.getByRole('link', {
            name: 'Logout',
        })
    }

    async navigate() {
        await this.page.goto('/');
    }

    async clickSignupLogin() {
        await this.signupLoginLink.click();
    }

    getLoggedInUser(name: string): Locator {
        return this.page.getByText(`Logged in as ${name}`, {
            exact: true
        });
    }

    async deleteAccount() {
        await this.deleteAccountLink.click();
    }

    async logout() {
        await this.logoutLink.click();
    }
}