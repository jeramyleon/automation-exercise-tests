import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly allProductsHeading: Locator;
    readonly productsList: Locator;
    readonly viewProductLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        this.allProductsHeading = page.getByRole('heading', {
            name: 'All Products',
            exact: true
        });

        this.productsList = page.locator('.features_items');

        this.viewProductLinks = this.productsList.locator(
            'a[href*="/product_details/"]'
        );
    }

    async clickFirstProduct() {
        await this.viewProductLinks.first().click();
    }
}