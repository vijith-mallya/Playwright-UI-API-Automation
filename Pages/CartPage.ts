import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly cartRows: Locator;
    readonly deleteButtons: Locator;
    readonly emptyCartMessage: Locator;
    readonly productNames: Locator;
    readonly productCategories: Locator;
    readonly productPrices: Locator;
    readonly proceedToCheckout: Locator;
    readonly grandTotal: Locator;
    readonly addressDetails: Locator
    readonly deliveryAddress: Locator;
    readonly billingAddress: Locator;
    readonly placeOrderButton: Locator;
    readonly orderComments: Locator;
    readonly viewCartButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartRows = page.locator('#cart_info_table tbody tr');
        this.deleteButtons = page.locator('.cart_quantity_delete');
        this.emptyCartMessage = page.getByText('Cart is empty!', { exact: false });
        this.productNames = page.locator('.cart_description h4 a');
        this.productCategories = page.locator('.cart_description p');
        this.productPrices = page.locator('.cart_price p');
        this.proceedToCheckout = page.locator('a.check_out');
        this.grandTotal = page.locator('.cart_total_price').last();
        this.addressDetails=page.locator('.step-one h2.heading').first()
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.orderComments = page.locator('textarea[name="message"]');
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
        this.viewCartButton = page.getByRole('link', { name: 'View Cart' });

        
    }

    // Navigate to the cart page
    async navigateToCart() {
    await this.page.goto('https://automationexercise.com/view_cart');
    }

    async viewCart(){
        await this.viewCartButton.click()
    }

    // Get the number of products present in the cart
    async getCartItemCount() {
        return await this.cartRows.count();
    }

    async clickProceedToCheckout() {
        await this.proceedToCheckout.click();
    }

    async getGrandTotal() {
        return await this.grandTotal.textContent();
    }

    async clickPlaceOrder() {
        await this.placeOrderButton.click();
    }

    // Enter comments before placing the order
    async enterOrderComments(comments: string) {
        await this.orderComments.fill(comments);
    }

    

    

    

}