import { randomUUID } from 'node:crypto';
import type { AddressInformation } from '../pages/SignupPage';

export function generateUser() {
    return {
        name: 'Test User',
        email: `testuser_${randomUUID()}@example.com`,
        password: 'TestPassword123!',
        day: '15',
        month: '6',
        year: '1999'
    };
}

export const testAddress: AddressInformation = {
    firstName: 'John',
    lastName: 'Doe',
    company: 'Test Company',
    address: '123 Test Street',
    address2: 'Apt 2',
    country: 'United States',
    state: 'New York',
    city: 'Brooklyn',
    zipcode: '11201',
    mobileNumber: '2025550147'
}
