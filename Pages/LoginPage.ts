
import { Page, Locator } from '@playwright/test';
import {BasePage} from './BasePage'
import process from 'node:process';
import {BASE_URL} from '../config/environment';
import { ROUTES } from '../config/routes';
import { loginData } from '../test-data/login-data';

export class LoginPage extends BasePage {
  
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly HomePage: Locator;
  readonly Cart:Locator
  

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.HomePage=page.getByRole('link', { name: 'Home' });
    this.Cart=page.getByRole('link', { name: 'Cart' });


  
  }

  async navigate() {
    await this.navigateTo(`${BASE_URL}${ROUTES.LOGIN}`);//Use the navigateTo method from BasePage to go to the login page
  }

  async login() {
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;

    if (!email || !password) {
      throw new Error('Email or password is missing from environment variables.');
    }

    await this.fillInput(this.emailInput,email);
    await this.fillInput(this.passwordInput,password);
    await this.clickElement(this.loginButton);

  }

  async loginwithinvalidpassword(){
    const email = process.env.TEST_EMAIL;
    const password = loginData.invalidPassword;
    if (!email) {
    throw new Error('TEST_EMAIL is missing from environment variables.');
    }
    await this.fillInput(this.emailInput,email);
    await this.fillInput(this.passwordInput,password);
    await this.clickElement(this.loginButton);

  }

   async loginwithinvalidemail(){
    const email = loginData.invalidEmail;
    const password = process.env.TEST_PASSWORD;
    if (!password) {
    throw new Error('TEST_PASSWORD is missing from environment variables.');
    }
    await this.fillInput(this.emailInput,email);
    await this.fillInput(this.passwordInput,password)
    await this.clickElement(this.loginButton);

  }

  async logout(){
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;


    await this.fillInput(this.emailInput,email!);
    await this.fillInput(this.passwordInput,password!);
    await this.clickElement(this.loginButton);

    await this.page.locator('a').filter({hasText:"Logout"}).click();
    
  }

    async getHomeText() {
      return await this.getElementText(this.HomePage);
  }

    async getCartText() {
      return await this.getElementText(this.Cart);
  }

   async loginWithCredentials(email: string, password: string) {

    await this.fillInput(this.emailInput, email);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);

}
}
