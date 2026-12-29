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
    readonly productCards: Locator;
    readonly cartModal: Locator;
    readonly continueShoppingButton: Locator;
    readonly viewCartLink: Locator;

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

        this.productCards = this.productsList.locator(
            '.product-image-wrapper'
        );

        this.cartModal = page.locator('#cartModal');

        this.continueShoppingButton = this.cartModal.getByRole('button', {
            name: 'Continue Shopping'
        });

        this.viewCartLink = this.cartModal.getByRole('link', {
            name: 'View Cart'
        });
    }

    async clickFirstProduct() {
        await this.viewProductLinks.first().click();
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    getProductCard(index: number): Locator {
        return this.productCards.nth(index);
    }

    async getProductName(index: number): Promise<string> {
        return (await this.getProductCard(index)
        .locator('.productinfo p')
        .innerText()).trim();
    }

    async getProductPrice(index: number): Promise<string> {
        return (await this.getProductCard(index)
        .locator('.productinfo h2')
        .innerText()).trim();
    }

    async addProductToCart(index: number) {
        const product = this.getProductCard(index);

        await product.hover();

        await product
            .locator('.product-overlay .add-to-cart')
            .click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
        await this.cartModal.waitFor({ state: 'hidden' });
    }

    async viewCart() {
        await this.viewCartLink.click();
    }
}