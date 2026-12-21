import { Page, Locator } from '@playwright/test';

export class TestCasesPage {
    readonly page: Page;
    readonly testCasesHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.testCasesHeading = page.getByRole('heading', {
            name: 'Test Cases',
            exact: true 
        });
    }
}

