
import { test, expect } from '../fixtures/test-fixtures';



test('TC_001 - Verify E-commerce Homepage', async ({ homepage }) => {

  await homepage.navigate();

  await expect(homepage.logo).toBeVisible();
  await homepage.page.waitForTimeout(2000); // Wait for 2 seconds to observe the logo visibility
  
});

test('TC_002 - Verify E-commerce Login Page', async ({ loginpage }) => {
    await loginpage.navigate();
    await expect(loginpage.page).toHaveURL('https://automationexercise.com/login');

});