export function generateRandomUser(){
    const uniqueId=`${Date.now()}${Math.floor(Math.random()*1000)}`;
    return {
        name: `TestUser${uniqueId}`,
        email: `testuser${uniqueId}@example.com`,
        password: 'Test@12345',
        days: '10',
        months: '5',
        years: '1995',
        firstName: `Test${uniqueId}`,
        lastName: 'User',
        company: 'ABC Technologies',
        address: 'MG Road',
        country: 'India',
        state: 'Karnataka',
        city: 'Bengaluru',
        zipcode: '560001',
        mobileNumber: '9876543210'
    };

}