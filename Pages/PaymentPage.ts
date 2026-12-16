import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentPage extends BasePage {

    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly payAndConfirmButton: Locator;
    readonly orderConfirmationMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Payment form locators

        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvc = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.payAndConfirmButton = page.locator('[data-qa="pay-button"]');
        this.orderConfirmationMessage = page.getByText('Congratulations! Your order has been confirmed!',{ exact: true });
    }

            // Enter cardholder name
        async enterNameOnCard(name: string) {
            await this.nameOnCard.fill(name);
        }

        // Enter card number
        async enterCardNumber(number: string) {
            await this.cardNumber.fill(number);
        }

        // Enter CVC
        async enterCVC(cvc: string) {
            await this.cvc.fill(cvc);
        }

        // Enter expiry month
        async enterExpiryMonth(month: string) {
            await this.expiryMonth.fill(month);
        }

        // Enter expiry year
        async enterExpiryYear(year: string) {
            await this.expiryYear.fill(year);
        }

        // Click Pay and Confirm Order
        async clickPayAndConfirm() {
            await this.payAndConfirmButton.click();
        }
}

