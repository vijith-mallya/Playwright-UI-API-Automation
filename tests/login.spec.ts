import{test,expect} from '../fixtures/test-fixtures';
import { LoginPage } from '../Pages/LoginPage';

test.beforeEach(async({loginpage})=>{
    await loginpage.navigate();
})

//Test1 
test('TC_002 - Verify E-commerce Login Page @smoke @regression ', async ({ loginpage }) => {
   
    await expect(loginpage.page).toHaveURL('https://automationexercise.com/login');

});

//Test2
test('TC_003 - Verify E-commerce Login Page Title', async ({ loginpage }) => {
    await expect(loginpage.page).toHaveTitle('Automation Exercise - Signup / Login');
});

test('TC_004 - verify successful login',async({loginpage})=>{
    
    await loginpage.login();

    await loginpage.page.context().storageState({path: 'playwright/.auth/user.json'});

    await expect(loginpage.page.locator('li').filter({hasText:"Logged in as" })).toBeVisible();
});

test('TC-005 - verify unsuccessful login with invalid password',async({loginpage})=>{
    await loginpage.loginwithinvalidpassword()
    await expect(loginpage.page.locator('p').filter({hasText:"Your email or password is incorrect!" })).toBeVisible();

})

test('TC-006 - verify unsuccessful login with invalid email',async({loginpage})=>{
    await loginpage.loginwithinvalidemail()
    await expect(loginpage.page.locator('p').filter({hasText:"Your email or password is incorrect!" })).toBeVisible();

})

test('TC-007 - verify logout',async({loginpage})=>{
    await loginpage.logout();
    await expect(loginpage.page.locator('h2').filter({hasText:"Login to your account"})).toBeVisible();
})

test('TC-008 - Loggin page validation',async({loginpage})=>{

    const home= await loginpage.getHomeText();
    const cart= await loginpage.getCartText();
    expect(home).toContain("Home")
    expect(cart).toContain("Cart")

})

test('TC-009 - verify password is getting maked',async({loginpage})=>{
    const passwordType=await loginpage.passwordInput.getAttribute('type')
    expect(passwordType).toBe('password')
})





