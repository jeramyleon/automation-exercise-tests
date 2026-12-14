import { Page, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { generateUser, testAddress } from './testData';

export async function registerUser(page: Page) {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const accountStatusPage = new AccountStatusPage(page);

    const user = generateUser()
    
    await homePage.navigate();
    await homePage.clickSignupLogin();

    await loginPage.signup(user.name, user.email);

    await signupPage.fillAccountInformation(
        user.password,
        user.day,
        user.month,
        user.year
    );

    await signupPage.selectSubscription();
    await signupPage.fillAddressInformation(testAddress);
    await signupPage.createAccount();

    await expect(signupPage.accountCreatedHeading).toBeVisible();

    await accountStatusPage.clickContinue();

    await expect(homePage.getLoggedInUser(user.name)).toBeVisible();

    return user; 
}