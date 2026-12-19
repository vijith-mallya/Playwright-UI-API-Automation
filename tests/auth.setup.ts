
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import fs from 'node:fs/promises';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login();

    await expect(
        page.locator('li').filter({ hasText: 'Logged in as' })
    ).toBeVisible();

    await fs.mkdir('playwright/.auth', { recursive: true });

    await page.context().storageState({ path: authFile });
});
