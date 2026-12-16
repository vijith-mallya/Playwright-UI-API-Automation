
import { Page, Locator } from '@playwright/test';
import {BasePage} from './BasePage';
import {BASE_URL} from '../config/environment';
import { ROUTES } from '../config/routes';


export class HomePage extends BasePage {
//Extends BasePage
//This means HomePage inherits the common methods from BasePage. 
  readonly logo: Locator;

  constructor(page: Page) {
    super(page);//Call the constructor of BasePage to initialize the page property  
    this.logo = page.locator('.logo');
  }

  async navigate() {
    await this.navigateTo(`${BASE_URL}${ROUTES.HOME}`);//Use the navigateTo method from BasePage to go to the home page
  }
}
