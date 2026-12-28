import { test, expect } from '../fixtures/test';
import { HomePage } from '../pages/HomePage';
import { FooterComponent } from '../components/FooterComponent';
import { generateUser } from '../utils/testData';

test('TC10 - Verify Subscription in Home Page', async ({ page }) => {
    const homePage = new HomePage(page);
    const footer = new FooterComponent(page);

    const user = generateUser();

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await footer.scrollToFooter();

    await expect(footer.subscriptionHeading).toBeVisible();

    await footer.subscribe(user.email);

    await expect(footer.successMessage).toBeVisible();

    await expect(footer.successMessage).toHaveText(
        'You have been successfully subscribed!'
    );
})

test('TC11 - Verify Subscription in Cart Page', async ({ page }) => {
    const homePage = new HomePage(page);
    const footer = new FooterComponent(page);

    const user = generateUser();

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickCart();

    await expect(page).toHaveURL('/view_cart');

    await footer.scrollToFooter();

    await expect(footer.subscriptionHeading).toBeVisible();

    await footer.subscribe(user.email);

    await expect(footer.successMessage).toBeVisible();

    await expect(footer.successMessage).toHaveText(
        'You have been successfully subscribed!'
    );
})