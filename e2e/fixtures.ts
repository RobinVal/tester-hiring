import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { AccountPage } from './pages/AccountPage';
import { TEST_USER } from './test-data';
import fs from 'fs';
import path from 'path';

const DB_TEMPLATE_PATH = path.resolve('db.template.json');
const DB_PATH = path.resolve('db.json');

type MyFixtures = {
    loginPage: LoginPage;
    profilePage: ProfilePage;
    accountPage: AccountPage;
    loggedInPage: any;
    isolatedDb: void;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    profilePage: async ({ page }, use) => {
        await use(new ProfilePage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },

    isolatedDb: [async ({}, use) => {
        fs.copyFileSync(DB_TEMPLATE_PATH, DB_PATH);

        await new Promise(resolve => setTimeout(resolve, 500));

        await use();
        fs.copyFileSync(DB_TEMPLATE_PATH, DB_PATH);
    }, { auto: true }],

    loggedInPage: async ({ page, loginPage }, use) => {
        await loginPage.goto();
        await loginPage.login(TEST_USER.email, TEST_USER.password);

        await page.waitForURL('**/settings/profile');

        await use(page);
    },
});

export { expect } from '@playwright/test';