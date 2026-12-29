import { Page, Locator} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartTable: Locator;
    readonly cartRows: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartTable = page.locator('#cart_info_table');

        this.cartRows = this.cartTable.locator('tbody tr');
    }

    getProductRow(productName: string): Locator {
        return this.cartRows.filter({
            has: this.page.getByRole('link', {
                name: productName,
                exact: true
            })
        });
    }

    getProductPrice(productName: string): Locator {
        return this.getProductRow(productName)
            .locator('.cart_price p');
    }

    getProductQuantity(productName: string): Locator {
        return this.getProductRow(productName)
            .locator('.cart_quantity button');
    }

    getProductTotal(productName: string): Locator {
        return this.getProductRow(productName)
            .locator('.cart_total_price');
    }
}