import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { generateUser, testAddress } from '../utils/testData';
import { registerUser } from '../utils/accountHelper';

test('TC-01 - Register User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const signupPage = new SignupPage(page);
    const accountStatusPage = new AccountStatusPage(page);
    const { name, email, password, day, month, year } = generateUser(); 

    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickSignupLogin();

    await expect(loginPage.signupHeading).toBeVisible();

    await loginPage.signup(name, email);

    await expect(signupPage.accountInformationHeading).toBeVisible();

    await expect(signupPage.nameInput).toHaveValue(name);
    await expect(signupPage.emailInput).toHaveValue(email);

    await signupPage.fillAccountInformation(
        password, day, month, year
    );

    await signupPage.selectSubscription();

    await signupPage.fillAddressInformation(testAddress);

    await signupPage.createAccount();

    await expect(signupPage.accountCreatedHeading).toBeVisible();

    await accountStatusPage.clickContinue();

    await expect(homePage.getLoggedInUser(name)).toBeVisible();

    await homePage.deleteAccount();

    await expect(accountStatusPage.accountDeletedHeading).toBeVisible();

    await accountStatusPage.clickContinue();
});

test('TC02 - Login User with correct email and password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const accountStatusPage = new AccountStatusPage(page);

    // Setup
    const user = await registerUser(page);
    await homePage.logout();

    // Test 
    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickSignupLogin();
    await expect(loginPage.loginHeading).toBeVisible();

    await loginPage.login(user.email, user.password);

    await expect(homePage.getLoggedInUser(user.name)).toBeVisible();
    
    // Account deletion
    await homePage.deleteAccount();
    await expect(accountStatusPage.accountDeletedHeading).toBeVisible();
});

test('TC03 - Login User with incorrect email and password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const { email } = generateUser();

    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickSignupLogin();

    await expect(loginPage.loginHeading).toBeVisible();

    await loginPage.login(email, 'WrongPasswordd123!');

    await expect(loginPage.loginErrorMessage).toBeVisible();
})

test('TC04 - Logout User', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const accountStatusPage = new AccountStatusPage(page);

    // Setup
    const user = await registerUser(page);
    await homePage.logout();

    // Test
    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickSignupLogin();
    await expect(loginPage.loginHeading).toBeVisible();

    await loginPage.login(user.email, user.password);

    await expect(homePage.getLoggedInUser(user.name)).toBeVisible();

    await homePage.logout();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginHeading).toBeVisible();

    // Cleanup
    await loginPage.login(user.email, user.password);
    await homePage.deleteAccount();

    await expect(accountStatusPage.accountDeletedHeading).toBeVisible();
})

test('TC05 - Register User with existing email', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const accountStatusPage = new AccountStatusPage(page);

    // Setup 
    const user = await registerUser(page);
    await homePage.logout();

    // Test 
    await homePage.navigate();
    await expect(page).toHaveTitle('Automation Exercise');

    await homePage.clickSignupLogin();

    await expect(loginPage.signupHeading).toBeVisible();

    await loginPage.signup(user.name, user.email);
    
    await expect(loginPage.signupErrorMessage).toBeVisible();

    // Cleanup 
    await loginPage.login(user.email, user.password);
    await homePage.deleteAccount();

    await expect(accountStatusPage.accountDeletedHeading).toBeVisible();
});
