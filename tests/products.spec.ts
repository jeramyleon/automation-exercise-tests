import { test, expect } from '../fixtures/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { parsePrice } from '../utils/priceHelper'; 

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

test('TC12 - Add Products in Cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickProducts();

    await expect(productsPage.allProductsHeading).toBeVisible();

    const firstProductName = await productsPage.getProductName(0);
    const firstProductPrice = await productsPage.getProductPrice(0);

    const secondProductName = await productsPage.getProductName(1);
    const secondProductPrice = await productsPage.getProductPrice(1);

    await productsPage.addProductToCart(0);

    await expect(productsPage.cartModal).toBeVisible();

    await productsPage.continueShopping();

    await productsPage.addProductToCart(1);

    await expect(productsPage.cartModal).toBeVisible();

    await productsPage.viewCart();

    await expect(page).toHaveURL('/view_cart');

    await expect(cartPage.cartTable).toBeVisible();
    await expect(cartPage.cartRows).toHaveCount(2);

    const products = [
        {
            name: firstProductName,
            price: firstProductPrice
        },
        {
            name: secondProductName,
            price: secondProductPrice
        }
    ];

    for (const product of products) {
        await expect(
            cartPage.getProductRow(product.name)
        ).toBeVisible();

        await expect(
            cartPage.getProductPrice(product.name)
        ).toHaveText(product.price);

        await expect(
            cartPage.getProductQuantity(product.name)
        ).toHaveText('1');

        const quantity = Number(
            await cartPage.getProductQuantity(product.name).innerText()
        );

        const total = parsePrice(
            await cartPage.getProductTotal(product.name).innerText()
        );

        expect(total).toBe(parsePrice(product.price) * quantity);
    }
})