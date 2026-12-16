import { test, expect } from '../fixtures/test-fixtures';
import {generateRandomUser} from '../utils/testDataGenerator'



test.beforeEach(async ({ registrationPage }) => {
    await registrationPage.navigate();
});

test('TC_001 - verify signup page',async({registrationPage})=>{
    await expect(registrationPage.nameInput).toBeVisible();
    await expect(registrationPage.emailInput).toBeVisible();
    await expect(registrationPage.signupButton).toBeVisible();
})

test('TC_002 -verify successful registration',async({registrationPage})=>{
    const user=generateRandomUser();
    await registrationPage.signup(user.name,user.email);
    await registrationPage.fillAccountDetails(user.password,
    user.days,
    user.months,
    user.years,
    user.firstName,
    user.lastName,
    user.company,
    user.address,
    user.country,
    user.state,
    user.city,
    user.zipcode,
    user.mobileNumber);
    await expect(registrationPage.page.getByText('Account Created!',{exact:true})).toBeVisible();
    await registrationPage.page.waitForTimeout(5000);

})

test('TC_003 - verify registration not possible with exisitng email',async({registrationPage})=>{

    const email= process.env.TEST_EMAIL;
    await registrationPage.signupwithExistingEmail('Existing User', email!);
    await expect(registrationPage.page.getByText('Email Address already exist!', { exact: true })).toBeVisible();

})