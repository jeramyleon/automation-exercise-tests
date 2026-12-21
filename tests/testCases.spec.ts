import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TestCasesPage } from '../pages/TestCasesPage';

test('TC07 - Verify Test Cases Page', async ({ page }) => {
    const homePage = new HomePage(page);
    const testCasesPage = new TestCasesPage(page);

    await homePage.navigate();

    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickTestCases();

    await expect(page).toHaveURL('/test_cases');

    await expect(testCasesPage.testCasesHeading).toBeVisible();
})