import { test, expect } from '../fixtures';
import { TEST_USER } from '../test-data';

test.describe('Login Flow Tests', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
    });

    test('should login successfully with valid credentials', async ({ page, loginPage }) => {
        await loginPage.login(TEST_USER.email, TEST_USER.password);
        await page.waitForURL('**/settings/profile');

        await expect(page).toHaveURL(/.*\/settings\/profile/);
    });

    test('should show validation error for invalid email on blur', async ({ loginPage }) => {
        await loginPage.emailInput.fill('invalid-email-format');
        await loginPage.emailInput.blur();

        const emailError = loginPage.alertMessage.first();
        await expect(emailError).toBeVisible();
        await expect(emailError).toHaveText('Please enter a valid email address');
    });

    test('should show validation error for empty password on blur', async ({ loginPage }) => {
        await loginPage.passwordInput.focus();
        await loginPage.passwordInput.blur();

        const passwordError = loginPage.alertMessage.first();
        await expect(passwordError).toBeVisible();
        await expect(passwordError).toHaveText('Password is required');
    });

    test('should allow checking the Remember me checkbox', async ({ loginPage }) => {
        await loginPage.rememberMeCheckbox.check();
        await expect(loginPage.rememberMeCheckbox).toBeChecked();
    });
});