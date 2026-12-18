import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';

test('TC06 - Contact Us Form', async ({ page }) => {
    const homePage = new HomePage(page);
    const contactUsPage = new ContactUsPage(page);

    await page.route('**/*', async (route) => {
        const url = route.request().url();

        if (
            url.includes('googlesyndication.com') ||
            url.includes('doubleclick.net') ||
            url.includes('googleadservies')
        ) {
            await route.abort();
        } else {
            await route.continue();
        }
    });

    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickContactUs();

    await page.waitForLoadState('domcontentloaded');

    await expect(contactUsPage.getInTouchHeading).toBeVisible();

    await contactUsPage.fillContactForm(
        'Test User',
        'testuser@example.com',
        'Test Inquiry',
        'This is an automated contact form test.'
    );

    await contactUsPage.uploadFile('fixtures/test-upload.txt');

    await expect(contactUsPage.fileInput).toHaveValue(
        /test-upload\.txt$/
    );

    await contactUsPage.submitForm();

    await expect(contactUsPage.successMessage).toBeVisible();

    await contactUsPage.clickHome();

    await expect(page).toHaveURL('/');
    await expect(page).toHaveTitle('Automation Exercise');
});