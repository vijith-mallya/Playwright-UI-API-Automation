import{test,expect} from '../fixtures/test-fixtures';

test('TC-008 - verify authenticated fixtures',async({authenticatedPage})=>{
    await authenticatedPage.goto('https://automationexercise.com');
    await expect(authenticatedPage.locator('li').filter({hasText:"Logged in as" })).toBeVisible();
})


test('TC_009 - Verify Products page for logged-in user', async ({ authenticatedPage }) => {

    await authenticatedPage.goto('https://automationexercise.com');

    await authenticatedPage.getByRole('link', { name: 'Products' }).click();

    await expect(authenticatedPage).toHaveURL(/products/);

    await expect(
        authenticatedPage.locator('.features_items')
    ).toBeVisible();

});