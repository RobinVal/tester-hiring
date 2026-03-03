import { test, expect } from '../fixtures';
import { TEST_USER } from '../test-data';

test.describe('Account Settings Tests @account', () => {

    test.beforeEach(async ({ page, loggedInPage, accountPage }) => {
        await accountPage.goto();
        await page.waitForURL('**/settings/account');
    });

    test('should display account page elements correctly @ui', async ({ accountPage }) => {
        await expect(accountPage.heading).toBeVisible();
        await expect(accountPage.changePasswordLink).toBeVisible();
        await expect(accountPage.deleteAccountButton).toBeVisible();
    });

    test('should open change password modal', async ({ page, accountPage }) => {
        await accountPage.changePasswordLink.click();
        await expect(accountPage.dialog).toBeVisible();
        await expect(page).toHaveURL(/.*\/settings\/account\/change-password/);

        await expect(accountPage.currentPasswordInput).toBeVisible();
        await expect(accountPage.newPasswordInput).toBeVisible();
        await expect(accountPage.confirmPasswordInput).toBeVisible();
    });

    test('should validate empty fields on password change @negative', async ({ accountPage }) => {
        await accountPage.changePasswordLink.click();
        await accountPage.submitPasswordChangeBtn.click();

        await expect(accountPage.alertMessage.first()).toBeVisible();
    });

    test('should successfully change password and verify by re-login @critical @mutation', async ({ page, accountPage, loginPage }) => {

        const originalPassword = TEST_USER.password;
        const newPassword = 'NewSecurePassword456!';

        await accountPage.changePasswordLink.click();
        await accountPage.currentPasswordInput.fill(originalPassword);
        await accountPage.newPasswordInput.fill(newPassword);
        await accountPage.confirmPasswordInput.fill(newPassword);
        await accountPage.submitPasswordChangeBtn.click();

        await expect(accountPage.dialog).toBeHidden();

        await page.getByTestId('sidebar-logout-button').click();
        await page.waitForURL('**/login');
        await loginPage.login(TEST_USER.email, newPassword);
        await page.waitForURL('**/settings/profile');

        await expect(page).toHaveURL(/.*\/settings\/profile/);
    });
});