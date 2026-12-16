import {test,expect} from '@playwright/test'
import{ createAPIContext } from '../../api/api-config';
import Ajv from 'ajv';
import { createValidator } from '../../api/api-validator';
import { productsSchema } from '../../test-data/products-schema';


test('API_001- verify get all products',async()=>{
    //step1: create api context
    const apiContext= await createAPIContext();
try{

    //step2: send get request 
    const startTime=Date.now();
    const response = await apiContext.get('/api/productsList')
    const endTime = Date.now();

    const responseTime = endTime - startTime

    console.log('API Response Time:', responseTime, 'ms');

    expect(responseTime).toBeLessThan(7000);

    //step:3 verify https status
    expect(response.status()).toBe(200)

    //read response body 
    const responseBody = await response.json();
    console.log(responseBody)
    // JSON Schema validation
    const validate = createValidator(productsSchema);
    expect(validate(responseBody)).toBe(true);

    //verify api response 
    expect(responseBody.responseCode).toBe(200)
    expect(responseBody.products.length).toBeGreaterThan(0);


    for (const product of responseBody.products) {

    expect(product.id).toBeDefined();
    expect(product.name).toBeTruthy();
    expect(product.price).toBeTruthy();

    }
    
   }
    finally {
        // Step 6: Close API context
        await apiContext.dispose();
    }
})

test('API_002 - Verify schema rejects invalid product data', async () => {

    const invalidProduct = {
        responseCode: 200,
        products: [
            {
                id: '1',  // Incorrect: schema expects number
                name: 'Blue Top',
                price: 'Rs. 500'
            }
        ]
    };

    const validate = createValidator(productsSchema);

    expect(validate(invalidProduct)).toBe(false);
    console.log(validate.errors);

});





