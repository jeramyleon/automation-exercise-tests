import { test, expect } from "../fixtures/test";

test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Automation Exercise');
})