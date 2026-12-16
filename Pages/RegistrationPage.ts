import {Page,Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class RegistrationPage extends BasePage{
    readonly nameInput:Locator;
    readonly emailInput:Locator;
    readonly signupButton:Locator;
    readonly titleMr:Locator;
    readonly titleMrs:Locator;
    readonly passwordInput:Locator;
    readonly days:Locator;
    readonly months: Locator;
    readonly years:Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;


    constructor(page:Page){
        super(page);
        this.nameInput=page.locator('input[data-qa="signup-name"]');
        this.emailInput=page.locator('input[data-qa="signup-email"]');
        this.signupButton=page.locator('button[data-qa="signup-button"]');
        this.titleMr=page.locator('input[id="id_gender1"]');
        this.titleMrs=page.locator('input[id="id_gender2"]');
        this.passwordInput=page.locator('input[id="password"]');
        this.days=page.locator('select[id="days"]');
        this.months=page.locator('select[id="months"]');
        this.years=page.locator('select[id="years"]');
        this.firstNameInput=page.locator('input[id="first_name"]');
        this.lastNameInput=page.locator('input[id="last_name"]');
        this.companyInput=page.locator('input[id="company"]');
        this.addressInput=page.locator('input[id="address1"]');
        this.countryDropdown=page.locator('select[id="country"]');
        this.stateInput=page.locator('input[id="state"]');
        this.cityInput=page.locator('input[id="city"]');
        this.zipcodeInput=page.locator('input[id="zipcode"]');
        this.mobileNumberInput=page.locator('input[id="mobile_number"]');
        this.createAccountButton=page.locator('button[data-qa="create-account"]');
    }

    async navigate() {
    await this.navigateTo('https://automationexercise.com/login');
    }

    async signup(name:string,email:string){
        await this.fillInput(this.nameInput,name);
        await this.fillInput(this.emailInput,email);
        await this.clickElement(this.signupButton);

    }

    async fillAccountDetails(password:string,days:string,months:string,years:string,firstName:string,lastName:string,company:string,address:string,country:string,state:string,city:string,zipcode:string,mobileNumber:string){
        await this.titleMr.check();
        await this.passwordInput.fill(password);
        await this.days.selectOption(days);
        await this.months.selectOption(months);
        await this.years.selectOption(years);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.companyInput.fill(company);
        await this.addressInput.fill(address);
        await this.countryDropdown.selectOption(country);
        await this.stateInput.fill(state);
        await this.cityInput.fill(city);
        await this.zipcodeInput.fill(zipcode);
        await this.mobileNumberInput.fill(mobileNumber);
        await this.clickElement(this.createAccountButton);
    }

    async signupwithExistingEmail(name:String,email:string){
        await this.fillInput(this.nameInput, 'Existing User');
        await this.fillInput(this.emailInput, email);
        await this.clickElement(this.signupButton);
    }

    

};