import { test, expect } from '../fixtures/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('TC08 - Verify All Products and Product Detail Page', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickProducts();

    await expect(page).toHaveURL('/products');

    await expect(productsPage.allProductsHeading).toBeVisible();
    await expect(productsPage.productsList).toBeVisible();
    await expect(productsPage.viewProductLinks.first()).toBeVisible();

    await productsPage.clickFirstProduct();

    await expect(page).toHaveURL(/\/product_details\/\d+$/);

    await expect(productDetailsPage.productName).toBeVisible();
    await expect(productDetailsPage.category).toBeVisible();
    await expect(productDetailsPage.price).toBeVisible();
    await expect(productDetailsPage.availability).toBeVisible();
    await expect(productDetailsPage.condition).toBeVisible();
    await expect(productDetailsPage.brand).toBeVisible();
});

test('TC09 - Search Product', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);

    const searchTerm = 'Blue Top';

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickProducts();

    await expect(page).toHaveURL('/products');
    await expect(productsPage.allProductsHeading).toBeVisible();

    await productsPage.searchProduct(searchTerm);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    await expect(productsPage.productNames.first()).toBeVisible();
    
    const productCount = await productsPage.productNames.count();

    expect(productCount).toBeGreaterThan(0);

    for (let i = 0; i < productCount; i++) {
        await expect(productsPage.productNames.nth(i)).toBeVisible();
    }

    await expect(
        productsPage.productNames.filter({ hasText: /^Blue Top$/ })
    ).toBeVisible();
});