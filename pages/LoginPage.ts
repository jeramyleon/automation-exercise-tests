import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly signupHeading: Locator;
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signupButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.signupHeading = page.getByRole('heading', {
            name: 'New User Signup!'
        });

        this.signupNameInput = page.getByRole('textbox', {
            name: 'Name',
            exact: true
        });

        this.signupEmailInput = page.getByTestId('signup-email');

        this.signupButton = page.getByRole('button', {
            name: 'Signup',
            exact: true 
        });
    }

    async signup(name: string, email: string) {
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }
}