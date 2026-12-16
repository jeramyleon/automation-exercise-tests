import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly signupHeading: Locator;
    readonly signupNameInput: Locator;
    readonly signupEmailInput: Locator;
    readonly signupButton: Locator;
    readonly loginHeading: Locator;
    readonly loginEmailInput: Locator;
    readonly loginPasswordInput: Locator;
    readonly loginButton: Locator;
    readonly loginErrorMessage: Locator;
    readonly signupErrorMessage: Locator;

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

        this.loginHeading = page.getByRole('heading', {
            name: 'Login to your account'
        });

        this.loginEmailInput = page.getByTestId('login-email');

        this.loginPasswordInput = page.getByTestId('login-password');

        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true 
        })

        this.loginErrorMessage = page.getByText(
            'Your email or password is incorrect!',
            { exact: true }
        );

        this.signupErrorMessage = page.getByText(
            'Email Address already exist!',
            { exact: true }
        )
    }

    async signup(name: string, email: string) {
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }

    async login(email: string, password: string) {
        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }
}

