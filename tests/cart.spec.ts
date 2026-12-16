import {test,expect} from '../fixtures/test-fixtures';
import { CartPage } from '../Pages/CartPage';
import { ProductsPage } from '../Pages/ProductsPage';


test('TC_001- Verify cart page navigation', async ({ cartPage }) => {
    await cartPage.navigateToCart()
    await expect(cartPage.page).toHaveURL(/view_cart/)

    const count = await cartPage.getCartItemCount()

    if (count>0){
        await expect(cartPage.cartRows.first()).toBeVisible();
    }
    else
    {
        await expect(cartPage.emptyCartMessage).toBeVisible();
    }

})

test('TC-002 - verify multiple product',async({productsPage,cartPage})=>{

    test.setTimeout(60000)

    //clear existing cart
    await productsPage.clearCart();

    //navigate to products page
    await productsPage.clickProduct();

    //add blue top
    await productsPage.viewProductDetails();
    await productsPage.addToCart();

     //navigate to products page
    await productsPage.clickProduct();

    // Add second product - Men Tshirt
    await productsPage.viewSecondProduct();
    await productsPage.addToCart();

    // Navigate to cart
    await cartPage.page.waitForTimeout(2000)
    await cartPage.navigateToCart();

    // Verify cart contains two products
    await expect(cartPage.cartRows).toHaveCount(2);

})

test('TC_003 - Verify individual product details in cart', async ({ productsPage, cartPage }) => {

    // Clear existing cart
    await productsPage.clearCart();

    // Add Blue Top
    await productsPage.clickProduct();
    await productsPage.viewProductDetails();
    await productsPage.addToCart();

    // Navigate to Products page
    await productsPage.clickProduct();

    // Add Men Tshirt
    await productsPage.viewSecondProduct();
    await productsPage.addToCart();

    // Navigate to cart
    await cartPage.viewCart()

    // Verify product names
    await expect(cartPage.productNames).toHaveText([
        'Blue Top',
        'Men Tshirt'
    ]);

    // Verify product categories
    await expect(cartPage.productCategories).toHaveText([
        'Women > Tops',
        'Men > Tshirts'
    ]);

    // Verify product prices
    await expect(cartPage.productPrices).toHaveText([
        'Rs. 500',
        'Rs. 400'
    ]);
});

test('TC_004 - Verify grand total amount at checkout', async ({ productsPage, cartPage }) => {

    // Clear existing cart
    await productsPage.clearCart();

    // Add Blue Top
    await productsPage.clickProduct();
    await productsPage.viewProductDetails();
    await productsPage.addToCart();

    // Navigate to Products page
    await productsPage.clickProduct();

    // Add Men Tshirt
    await productsPage.viewSecondProduct();
    await productsPage.addToCart();

    // Navigate to cart
    await cartPage.page.waitForTimeout(2000)
    await cartPage.viewCart();

    // Proceed to checkout
    await cartPage.clickProceedToCheckout();

    // Verify grand total
    await expect(cartPage.grandTotal).toHaveText('Rs. 900');
});

test('TC_005 - Verify delivery address at checkout', async ({ productsPage, cartPage }) => {

    // Clear existing cart
    await productsPage.clearCart();

    // Add Blue Top
    await productsPage.clickProduct();
    await productsPage.viewProductDetails();
    await productsPage.addToCart();

    // Navigate to cart
    await cartPage.navigateToCart();

    // Proceed to checkout
    await cartPage.clickProceedToCheckout();

    // Verify delivery address
    await expect(cartPage.deliveryAddress).toContainText([
        '. Vijith Mallya',
        'dfcgv',
        'xccv',
        'sd',
        'udupi karnataka',
        '574105',
        'India',
        '5678904567'
    ].join(' '));
});

test('TC_006 - Verify billing address at checkout', async ({ productsPage, cartPage }) => {

    // Clear existing cart
    await productsPage.clearCart();

    // Add Blue Top
    await productsPage.clickProduct();
    await productsPage.viewProductDetails();
    await productsPage.addToCart();

    // Navigate to cart
    await cartPage.viewCart()

    // Proceed to checkout
    await cartPage.clickProceedToCheckout();

    // Verify billing address
    await expect(cartPage.billingAddress).toContainText([
        '. Vijith Mallya',
        'dfcgv',
        'xccv',
        'sd',
        'udupi karnataka',
        '574105',
        'India',
        '5678904567'
    ].join(' '));

    //verify address details heading

    await expect(cartPage.addressDetails).toContainText("Address Details")
});


test('TC_007 - Verify order placement', async ({ productsPage, cartPage }) => {

    // Step 1: Clear existing cart items
    await productsPage.clearCart();

    // Step 2: Navigate to products page
    await productsPage.navigate();
    await productsPage.clickProduct();

    // Step 3: Open Blue Top product details
    await productsPage.viewProductDetails();

    // Step 4: Add product to cart
    await productsPage.addToCart();

    // Step 5: Navigate to cart
    await cartPage.viewCart()

    // Step 6: Verify product is added
    await expect(cartPage.cartRows).toHaveCount(1);

    // Step 7: Proceed to checkout
    await cartPage.clickProceedToCheckout();

    // Step 8: Enter order comments
    await cartPage.enterOrderComments(
        'Please deliver the order carefully.'
    );

    // Step 9: Click Place Order
    await cartPage.clickPlaceOrder();

    // Step 10: Verify payment page navigation
    await expect(cartPage.page).toHaveURL(/payment/);

});

test('TC_008 - Verify complete order placement', async ({productsPage,cartPage,paymentPage}) => {

    // Step 1: Clear existing cart
    await productsPage.clearCart();

    // Step 2: Navigate to products
    await productsPage.navigate();
    await productsPage.clickProduct();

    // Step 3: View Blue Top details
    await productsPage.viewProductDetails();

    // Step 4: Add product to cart
    await productsPage.addToCart();

    // Step 5: Navigate to cart
    await cartPage.navigateToCart();

    // Step 6: Verify cart contains one product
    await expect(cartPage.cartRows).toHaveCount(1);

    // Step 7: Proceed to checkout
    await cartPage.clickProceedToCheckout();

    // Step 8: Enter order comments
    await cartPage.enterOrderComments(
        'Please deliver the order carefully.'
    );

    // Step 9: Click Place Order
    await cartPage.clickPlaceOrder();

    console.log('Payment name loaded:', !!process.env.PAYMENT_NAME);
    console.log('Card number loaded:', !!process.env.PAYMENT_CARD_NUMBER);
    console.log('CVC loaded:', !!process.env.PAYMENT_CVC);

    // Step 10: Enter payment details from .env
    await paymentPage.enterNameOnCard(
        process.env.PAYMENT_NAME!
    );

    await paymentPage.enterCardNumber(
        process.env.PAYMENT_CARD_NUMBER!
    );

    await paymentPage.enterCVC(
        process.env.PAYMENT_CVC!
    );

    await paymentPage.enterExpiryMonth(
        process.env.PAYMENT_EXPIRY_MONTH!
    );

    await paymentPage.enterExpiryYear(
        process.env.PAYMENT_EXPIRY_YEAR!
    );

    // Step 11: Pay and confirm order
    await paymentPage.clickPayAndConfirm();

    // Step 12: Verify successful order confirmation
    await expect(paymentPage.orderConfirmationMessage)
        .toBeVisible();

});