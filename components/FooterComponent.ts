import { Page, Locator } from '@playwright/test';

export class FooterComponent {
    readonly page: Page;
    readonly footer: Locator;
    readonly subscriptionHeading: Locator;
    readonly emailInput: Locator;
    readonly subscribeButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.footer = page.locator('#footer');

        this.subscriptionHeading = this.footer.getByRole('heading', {
            name: 'Subscription',
            exact: true
        });

        this.emailInput = this.footer.getByPlaceholder(
            'Your email address'
        );

        this.subscribeButton = this.footer.locator('#subscribe');

        this.successMessage = this.footer.locator('#success-subscribe'); 
    }

    async scrollToFooter() {
        await this.subscriptionHeading.scrollIntoViewIfNeeded();
    }

    async subscribe(email: string) {
        await this.emailInput.fill(email);
        await this.subscribeButton.click();
    }
}