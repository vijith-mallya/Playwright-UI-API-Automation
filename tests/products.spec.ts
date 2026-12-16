import {test,expect} from '../fixtures/test-fixtures';


test.beforeEach(async({productsPage})=>{
    await productsPage.navigate();
    
})

test('Tc_001 - verify products page',async({productsPage})=>{
    await expect(productsPage.pageTitle).toBeVisible();
    await expect(productsPage.pageTitle).toHaveText('Features Items');
    await expect(productsPage.page.locator('li').filter({hasText:'Logged in as'})).toBeVisible();
    await productsPage.clickProduct();
    await expect(productsPage.page.locator('.title.text-center')).toHaveText('All Products');
    
})

test('TC_002 - verify product listing',async({productsPage})=>{
    await expect(productsPage.page.locator('li').filter({ hasText: 'Logged in as' }) ).toBeVisible();
    
    await productsPage.clickProduct();

    const totalProducts= await productsPage.productCards.count();
    console.log(`Product cards count: ${totalProducts}`);
    expect(totalProducts).toBeGreaterThan(0);
})

test('TC_003 - verify product name',async({productsPage})=>{
    await productsPage.clickProduct();
    const productNames = await productsPage.productNames.first().innerText();
    console.log(`First product name: ${productNames}`);
    expect(productNames).not.toBe('');
})

test('TC_004 - verify product price',async({productsPage})=>{
    await productsPage.clickProduct();
    const productPrices= await productsPage.productPrices.first().innerText();
    console.log(`first product price: ${productPrices}`);
    expect(productPrices).not.toBe('');
})

test('TC_005 - verify all product names',async({productsPage})=>{
    await productsPage.clickProduct();
    const totalProducts= await productsPage.productNames.count();
    for(let i=0;i<totalProducts;i++){
        const productName= await productsPage.productNames.nth(i).innerText();
        console.log(`product ${i+1} : ${productName}`);
        expect(productName).not.toBe('');
    }
})

test('TC_006 - verify all product prices', async ({ productsPage }) => {

    await productsPage.clickProduct();

    const totalPrices = await productsPage.productPrices.count();

    for (let i = 0; i < totalPrices; i++) {

        const productPrice = await productsPage.productPrices.nth(i).innerText();
        const productName =await productsPage.productNames.nth(i).innerText();
        console.log(`${productName} price is : ${productPrice}`);

        expect(productPrice).toContain('Rs.');
    }
})

test('TC_007 - verify product search',async({productsPage})=>{
    await productsPage.clickProduct();
    await productsPage.searchProduct('Blue Top');
    await expect(productsPage.productNames.first()).toHaveText('Blue Top');
})

test('TC_008 - verify product search with invalid product',async({productsPage})=>{

    await productsPage.clickProduct();
    await productsPage.searchProduct('Invalid product');
    await expect(productsPage.productNames).toHaveCount(0);
    
})

test('TC_009 - verify Blue Top product details page', async ({ productsPage }) => {

    await productsPage.clickProduct();

    await productsPage.viewProductDetails();

    await expect(productsPage.page).toHaveURL('https://automationexercise.com/product_details/1');

    await expect(productsPage.page.locator('.product-information').filter({ hasText: 'Blue Top' })).toBeVisible();
    // Product category
    await expect(productsPage.productCategory).toContainText('Women > Tops');

    // Product price
    await expect(productsPage.productDetailPrice).toHaveText('Rs. 500');

    // Availability
    await expect(productsPage.productAvailability).toContainText('In Stock');

    // Condition
    await expect(productsPage.productCondition).toContainText('New');

    // Brand
    await expect(productsPage.productBrand).toContainText('Polo');
});

test('TC_010 - verify add product to cart', async ({ productsPage }) => {

    await productsPage.clearCart();

    await productsPage.clickProduct();

    await productsPage.viewProductDetails();

    await productsPage.addToCart();

    await expect(productsPage.addedModalTitle).toHaveText('Added!'); 

    await productsPage.clickViewCart();

    await expect(productsPage.page).toHaveURL(/view_cart/);


});

test('TC_011 - verify product details in cart', async ({ productsPage }) => {

    await productsPage.clearCart();

    await productsPage.clickProduct();

    await productsPage.viewProductDetails();

    await productsPage.addToCart();

    await productsPage.clickViewCart();

    await expect(productsPage.cartProductName).toHaveText('Blue Top');

    await expect(productsPage.cartProductCategory).toHaveText('Women > Tops');

    await expect(productsPage.cartProductPrice).toHaveText('Rs. 500');

    await expect(productsPage.cartProductQuantity).toHaveText('1');

    await expect(productsPage.cartProductTotal).toHaveText('Rs. 500');

});

test('TC_012 - verify product quantity in cart', async ({ productsPage }) => {

    await productsPage.clearCart();

    await productsPage.clickProduct();

    await productsPage.viewProductDetails();

    await productsPage.changeProductQuantity('3');

    await productsPage.addToCart();

    await expect(productsPage.addedModalTitle).toHaveText('Added!');

    await productsPage.clickViewCart();

    await expect(productsPage.cartProductName).toHaveText('Blue Top');

    await expect(productsPage.cartProductQuantity).toHaveText('3');

    await expect(productsPage.cartProductTotal).toHaveText('Rs. 1500');

});






