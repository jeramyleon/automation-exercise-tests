import { Page, Locator } from '@playwright/test';

export class ContactUsPage {
    readonly page: Page;
    readonly getInTouchHeading: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;
    readonly fileInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    readonly homeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.getInTouchHeading = page.getByRole('heading', {
            name: 'Get In Touch',
            exact: true
        });

        this.nameInput = page.getByTestId('name');
        this.emailInput = page.getByTestId('email');
        this.subjectInput = page.getByTestId('subject');
        this.messageInput = page.getByTestId('message');

        this.fileInput = page.locator('input[type="file"]');

        this.submitButton = page.getByTestId('submit-button');

        this.successMessage = page.locator('#contact-page').getByText(
            'Success! Your details have been submitted successfully.',
            { exact: true }
        );

        this.homeButton = page.locator('#contact-page').getByRole('link', {
            name: 'Home'
        });
    }

    async fillContactForm(
        name: string,
        email: string,
        subject: string,
        message: string
    ) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }

    async uploadFile(filePath: string) {
        await this.fileInput.setInputFiles(filePath);
    }

    async submitForm() {
        this.page.once('dialog', async (dialog) => {
            await dialog.accept();
        });

        await this.submitButton.click();
    }

    async clickHome() {
        await this.homeButton.click();
    }
}