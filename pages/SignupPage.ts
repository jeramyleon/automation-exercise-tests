import { Page, Locator } from '@playwright/test';

export interface AddressInformation {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string; 
    mobileNumber: string;
}

export class SignupPage {
    readonly page: Page;
    readonly accountInformationHeading: Locator; 
    readonly titleRadio: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator; 
    readonly passwordInput: Locator; 
    readonly dayDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;
    readonly newsletterCheckbox: Locator;
    readonly specialOffersCheckbox: Locator; 
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly address2Input: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedHeading: Locator;  

    constructor(page: Page) {
        this.page = page; 

        this.accountInformationHeading = page.getByText(
            'Enter Account Information', { exact: true }
        );

        this.titleRadio = page.getByRole('radio', { name: 'Mr.' });
        this.nameInput = page.getByTestId('name');
        this.emailInput = page.getByTestId('email');
        this.passwordInput = page.getByTestId('password');
        this.dayDropdown = page.getByTestId('days');
        this.monthDropdown = page.getByTestId('months');
        this.yearDropdown = page.getByTestId('years');
        this.firstNameInput = page.getByTestId('first_name');
        this.lastNameInput = page.getByTestId('last_name');
        this.companyInput = page.getByTestId('company');
        this.addressInput = page.getByTestId('address');
        this.address2Input = page.getByTestId('address2');
        this.countryDropdown = page.getByTestId('country');
        this.stateInput = page.getByTestId('state');
        this.cityInput = page.getByTestId('city');
        this.zipcodeInput = page.getByTestId('zipcode');
        this.mobileNumberInput = page.getByTestId('mobile_number');
        this.createAccountButton = page.getByTestId('create-account');
        this.accountCreatedHeading = page.getByTestId('account-created');

        this.newsletterCheckbox = page.getByLabel(
            'Sign up for our newsletter'
        );

        this.specialOffersCheckbox = page.getByLabel(
            'Receive special offers from our partners!'
        );
    }

    async fillAccountInformation(
        password: string,
        day: string,
        month: string,
        year: string
    ) {
        await this.titleRadio.check();
        await this.passwordInput.fill(password);
        await this.dayDropdown.selectOption(day);
        await this.monthDropdown.selectOption(month);
        await this.yearDropdown.selectOption(year);
    }

    async selectSubscription() {
        await this.newsletterCheckbox.check();
        await this.specialOffersCheckbox.check();
    }

    async fillAddressInformation(data: AddressInformation) {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.companyInput.fill(data.company);
        await this.addressInput.fill(data.address);
        await this.address2Input.fill(data.address2);
        await this.countryDropdown.selectOption(data.country);
        await this.stateInput.fill(data.state);
        await this.cityInput.fill(data.city);
        await this.zipcodeInput.fill(data.zipcode);
        await this.mobileNumberInput.fill(data.mobileNumber);
    }

    async createAccount() {
        await this.createAccountButton.click();
    }
}