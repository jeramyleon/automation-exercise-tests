import { test, expect } from '@playwright/test';

test('TC-01 Register User', async ({ page }) => {
    const name = 'Test User';
    const email = `testuser_${Date.now()}@example.com`;
    const password = 'TestPassword123!';

    await page.goto('/');
    await expect(page).toHaveTitle('Automation Exercise');

    await page.getByRole('link', { name: 'Signup / Login '}).click();

    await expect(
        page.getByRole('heading', { name: 'New User Signup! '})
    ).toBeVisible();

    await page.getByRole('textbox', { name: 'Name', exact: true }).fill(name);

    await page.locator('[data-qa="signup-email"]').fill(email);

    await page.getByRole('button', { name: 'Signup', exact: true }).click();

    await expect(
        page.getByText('Enter Account Information', { exact: true })
    ).toBeVisible();

    await page.getByRole('radio', {name: 'Mr. '}).check();

    await expect(page.locator('[data-qa="name"]')).toHaveValue(name);
    await expect(page.locator('[data-qa="email"]')).toHaveValue(email);

    await page.locator('[data-qa="password"]').fill(password);

    await page.locator('[data-qa="days"]').selectOption('15');
    await page.locator('[data-qa="months"]').selectOption('6');
    await page.locator('[data-qa="years"]').selectOption('1999');

    await page.getByLabel('Sign up for our newsletter!').check();

    await page.getByLabel('Receive special offers from our partners!').check();

    await page.getByTestId('first_name').fill('John');
    await page.getByTestId('last_name').fill('Doe');
    await page.getByTestId('company').fill('Test Company');
    await page.getByTestId('address').fill('123 Test Street');
    await page.getByTestId('address2').fill('Apt 2');
    await page.getByTestId('country').selectOption('United States');
    await page.getByTestId('state').fill('New York');
    await page.getByTestId('city').fill('Brooklyn');
    await page.getByTestId('zipcode').fill('11201');
    await page.getByTestId('mobile_number').fill('2025550147');

    await page.getByTestId('create-account').click();

    await expect(
        page.getByTestId('account-created')
    ).toBeVisible();

    await page.getByTestId('continue-button').click();

    await expect(
        page.getByText(`Logged in as ${name}`, { exact: true })
    ).toBeVisible();

    await page.getByRole('link', { name: 'Delete Account' }).click();

    await expect(
        page.getByTestId('account-deleted')
    ).toBeVisible();

    await page.getByTestId('continue-button').click();
})

