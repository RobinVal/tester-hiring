import { Page, Locator } from '@playwright/test';

export class AccountPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly changePasswordLink: Locator;
    readonly deleteAccountButton: Locator;
    readonly dialog: Locator;
    readonly currentPasswordInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly submitPasswordChangeBtn: Locator;
    readonly alertMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByTestId('account-heading');
        this.changePasswordLink = page.getByTestId('change-password-link');
        this.deleteAccountButton = page.getByRole('button', { name: 'Delete account' });
        this.dialog = page.getByRole('dialog');
        this.currentPasswordInput = page.getByLabel('Current password');
        this.newPasswordInput = page.getByLabel('New password', { exact: true });
        this.confirmPasswordInput = page.getByLabel('Confirm new password');
        this.submitPasswordChangeBtn = this.dialog.getByRole('button', { name: 'Change password' });
        this.alertMessage = page.locator('role=alert');
    }

    async goto() {
        await this.page.goto('/settings/account');
    }
}