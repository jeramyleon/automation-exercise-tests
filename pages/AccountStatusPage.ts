import { Page, Locator } from '@playwright/test';

export class AccountStatusPage {
    readonly continueButton: Locator;
    readonly accountDeletedHeading: Locator;

    constructor(page: Page) {
        this.continueButton = page.getByTestId('continue-button');
        this.accountDeletedHeading = page.getByTestId('account-deleted');
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}