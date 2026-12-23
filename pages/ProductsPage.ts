import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly allProductsHeading: Locator;
    readonly productsList: Locator;
    readonly viewProductLinks: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;
    readonly productNames: Locator;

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

        this.searchInput = page.getByPlaceholder('Search Product');

        this.searchButton = page.locator('#submit_search');

        this.searchedProductsHeading = page.getByRole('heading', {
            name: 'Searched Products',
            exact: true
        });

        this.productNames = this.productsList.locator('.productinfo p');
    }

    async clickFirstProduct() {
        await this.viewProductLinks.first().click();
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }
}