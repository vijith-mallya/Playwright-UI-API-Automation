import { test, expect } from '@playwright/test';
import { createAPIContext } from '../../api/api-config';

test('API_001 - Verify account creation', async () => {

    const apiContext = await createAPIContext();

    try {
        const email = `testuser${Date.now()}@example.com`;

        const userData = 
            {
                name: 'Test User',
                email: email,
                password: 'Test@123',
                title: 'Mr',
                birth_date: '12',
                birth_month: '5',
                birth_year: '1995',
                firstname: 'Test',
                lastname: 'User',
                company: 'TCS',
                address1: 'Bangalore',
                address2: 'India',
                country: 'India',
                zipcode: '560001',
                state: 'Karnataka',
                city: 'Bangalore',
                mobile_number: '9999999999'
            }
     

        //request - Create account
        const response = await apiContext.post('/api/createAccount',
        { form : userData});

       

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        console.log(responseBody);

        expect(responseBody.responseCode).toBe(201);
        expect(responseBody.message).toBe('User created!');

        console.log('User Name:', userData.name);
        console.log('User Email:', userData.email);
        
        

    } finally {
        await apiContext.dispose();
    }
});


test('API_003 - verify account creation with existing email',async()=>{
    const apiContext=await createAPIContext();

    try{
        const email = `testuser${Date.now()}@example.com`;
        
        const userdata ={
            name: 'Test User',
            email: email,
            password: 'Test@123',
            title: 'Mr',
            birth_date: '12',
            birth_month: '5',
            birth_year: '1995',
            firstname: 'Test',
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

        //first request - Create account
        const firstResponse = await apiContext.post('/api/createAccount',
        {form: userdata});

        expect(firstResponse.status()).toBe(200);

        //Second request - use the same email 

        const secondResponse=await apiContext.post('/api/createAccount',{form:userdata});

        expect(secondResponse.status()).toBe(200);

        const secondBody = await secondResponse.json();

        expect(secondBody.responseCode).toBe(400);
        expect(secondBody.message).toBe('Email already exists!');
        console.log(secondBody);


    }finally {
        await apiContext.dispose();
    }

});



