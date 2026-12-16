
import{HomePage} from '../Pages/HomePage'
import { LoginPage } from '../Pages/LoginPage';
import {test as base , expect, Page} from '@playwright/test';
import {RegistrationPage} from '../Pages/RegistrationPage'
import {ProductsPage} from '../Pages/ProductsPage'
import { CartPage } from '../Pages/CartPage';
import { PaymentPage } from '../Pages/PaymentPage';



type MyFixtures={
    homepage:HomePage;
    loginpage:LoginPage;
    authenticatedPage: Page;
    registrationPage:RegistrationPage;
    productsPage:ProductsPage;
    cartPage:CartPage
    paymentPage: PaymentPage;
}

export const test=base.extend<MyFixtures>({
    homepage:async({page},use)=>{
        const homepage=new HomePage(page);
        await use(homepage);
        
    },
    loginpage:async({page},use)=>{
        const loginpage=new LoginPage(page);
        await use(loginpage);
    },
    authenticatedPage:async({browser},use)=>{
        const context=await browser.newContext({
            storageState:'playwright/.auth/user.json'
        });
        const page= await context.newPage();
        await use(page);
        await context.close();

    },
    registrationPage:async({page},use)=>{
        const registrationPage=new RegistrationPage(page);
        await use(registrationPage);
    },
    productsPage:async({authenticatedPage},use)=>{
        const productsPage=new ProductsPage(authenticatedPage);
        await use(productsPage);
    },
    cartPage : async({authenticatedPage},use)=>{
        const cartPage = new CartPage(authenticatedPage)
        await use(cartPage)
    },
    paymentPage: async ({ authenticatedPage }, use) => {
    const paymentPage = new PaymentPage(authenticatedPage);
    await use(paymentPage);
    },


});

export {expect} from '@playwright/test';

