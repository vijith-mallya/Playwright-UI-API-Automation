
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import fs from 'node:fs/promises';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    console.log('Current URL:', page.url());
    console.log('Page title:', await page.title());
    console.log('Page content:', (await page.locator('body').innerText()).slice(0, 500));
    await loginPage.login();

    await expect(
        page.locator('li').filter({ hasText: 'Logged in as' })
    ).toBeVisible();

    await fs.mkdir('playwright/.auth', { recursive: true });

    await page.context().storageState({ path: authFile });
});
