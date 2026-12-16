import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    readonly pageTitle: Locator;
    readonly Product: Locator;
    readonly productCards: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly viewProductButton: Locator;
    readonly productCategory: Locator;
    readonly productDetailPrice: Locator;
    readonly productAvailability: Locator;
    readonly productCondition: Locator;
    readonly productBrand: Locator;
    readonly addToCartButton: Locator;
    readonly addedModalTitle: Locator;
    readonly viewCartLink: Locator;
    readonly cartProduct: Locator;
    readonly cartProductName: Locator;
    readonly cartProductCategory: Locator;
    readonly cartProductPrice: Locator;
    readonly cartProductQuantity: Locator;
    readonly cartProductTotal: Locator;
    readonly productQuantity: Locator;
    readonly deleteCartProduct: Locator;
    readonly secondProduct: Locator;

    constructor(page: Page) {
        super(page);

       this.pageTitle = page.getByRole('heading', {name: 'Features Items',exact: true});
       this.Product = page.getByRole('link', { name: /Products/ });
       this.productCards = page.locator('.productinfo');
       this.productNames = page.locator('.productinfo p');
       this.productPrices = page.locator('.productinfo h2');
       this.searchInput = page.locator('#search_product');
       this.searchButton = page.locator('#submit_search');
       this.viewProductButton = page.locator('a[href="/product_details/1"]');
       this.productCategory = page.locator('.product-information p').filter({ hasText: 'Category:' });
       this.productDetailPrice = page.locator('.product-information span span');
       this.productAvailability = page.locator('.product-information p').filter({ hasText: 'Availability:' });
       this.productCondition = page.locator('.product-information p').filter({ hasText: 'Condition:' });
       this.productBrand = page.locator('.product-information p').filter({ hasText: 'Brand:' });
       this.addToCartButton = page.locator('button.cart');
       this.addedModalTitle = page.locator('.modal-title');
       this.viewCartLink = page.getByText('View Cart', { exact: true });
       this.cartProduct = page.locator('#product-1');
       this.secondProduct = page.locator('a[href="/product_details/2"]');
       // Cart product details
       this.cartProductName = this.cartProduct.locator('.cart_description h4 a');
       this.cartProductCategory = this.cartProduct.locator('.cart_description p');
       this.cartProductPrice = this.cartProduct.locator('.cart_price p');
       this.cartProductQuantity = this.cartProduct.locator('.cart_quantity button');
       this.cartProductTotal = this.cartProduct.locator('.cart_total_price');
       this.productQuantity = page.locator('#quantity');
       this.deleteCartProduct = page.locator('.cart_quantity_delete');


    }

    async navigate() {
        await this.navigateTo('https://automationexercise.com/login');
    }
    async clickProduct(){
        await this.clickElement(this.Product)
    }

    async searchProduct(productName: string){
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async viewProductDetails(){
        await this.clickElement(this.viewProductButton);
    }

    async addToCart() {
        await this.clickElement(this.addToCartButton);
    }

    async clickViewCart() {
        await this.clickElement(this.viewCartLink);
    }

    async changeProductQuantity(quantity: string) {
        await this.productQuantity.fill(quantity);
    }

    async clearCart() {
    await this.page.goto('https://automationexercise.com/view_cart');

    const deleteButtons = this.page.locator('.cart_quantity_delete');

    // Wait until the number of Delete buttons decreases, 
    // confirming that the product was removed from the cart.
    while (await deleteButtons.count() > 0) {
        const countBefore = await deleteButtons.count();

        await deleteButtons.first().click();

        await this.page.waitForFunction(
            (previousCount) =>
                document.querySelectorAll('.cart_quantity_delete').length < previousCount,
            countBefore
        );
    }
    
    }

    async viewSecondProduct() {
        await this.clickElement(this.secondProduct);
    }
    

    

}

    








    


