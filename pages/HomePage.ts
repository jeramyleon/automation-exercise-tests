import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly signupLoginLink: Locator;
    readonly deleteAccountLink: Locator;
    readonly logoutLink: Locator;
    readonly contactUsLink: Locator;
    readonly testCasesLink: Locator;
    readonly productsLink: Locator; 
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.signupLoginLink = page.getByRole('link', {
            name: 'Signup / Login'
        });

        this.deleteAccountLink = page.getByRole('link', {
            name: 'Delete Account'
        });

        this.logoutLink = page.getByRole('link', {
            name: 'Logout',
        });

        this.contactUsLink = page.getByRole('link', {
            name: 'Contact us'
        });

        this.testCasesLink = page.getByRole('link', {
            name: 'Test Cases',
            exact: true 
        });

        this.productsLink = page.getByRole('link', {
            name: 'Products',
        });

        this.cartLink = page.locator('header a[href="/view_cart"]');
    }

    async navigate() {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded'
        });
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

    async clickContactUs() {
        await this.contactUsLink.click();
    }

    async clickTestCases() {
        await this.testCasesLink.click();
    }

    async clickProducts() {
        await this.productsLink.click();
    }

    async clickCart() {
        await this.cartLink.click();
    }
}