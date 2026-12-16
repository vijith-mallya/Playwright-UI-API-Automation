import { test, expect } from '@playwright/test';
import { createAPIContext } from '../../api/api-config';
import { LoginPage } from '../../Pages/LoginPage';


test('INT_001 - Create user through API and login through UI', async ({ page }) => {

    const apiContext = await createAPIContext();

    

    const email = `integration${Date.now()}@example.com`;

const userData = {
    name: 'Integration User',
    email: email,
    password: 'Test@123',
    title: 'Mr',
    birth_date: '12',
    birth_month: '5',
    birth_year: '1995',
    firstname: 'Integration',
    lastname: 'User',
    company: 'TCS',
    address1: 'Bangalore',
    address2: 'India',
    country: 'India',
    zipcode: '560001',
    state: 'Karnataka',
    city: 'Bangalore',
    mobile_number: '9999999999'
};
let accountCreated=false

try
{

const response = await apiContext.post('/api/createAccount', {form: userData});

expect(response.status()).toBe(200);

const responseBody = await response.json();

expect(responseBody.responseCode).toBe(201);
expect(responseBody.message).toBe('User created!');

accountCreated = true;

console.log('User created successfully:', email);

//calling login method 
const loginPage = new LoginPage(page);

await loginPage.navigate();

await loginPage.loginWithCredentials(userData.email,userData.password);

await expect(page.getByText('Logged in as Integration User')).toBeVisible();

} finally {
        try {
        if (accountCreated) {

            const deleteResponse = await apiContext.delete('/api/deleteAccount',
                {
                    form: {
                        email: userData.email,
                        password: userData.password
                    }
                });

            expect(deleteResponse.status()).toBe(200);

            const deleteBody = await deleteResponse.json();

            expect(deleteBody.responseCode).toBe(200);
            expect(deleteBody.message).toBe('Account deleted!');

            console.log('Test account deleted successfully');
        }
    } finally {
        
        await apiContext.dispose();
    }
}

});

