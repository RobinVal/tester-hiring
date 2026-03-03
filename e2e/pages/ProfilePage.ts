import { Page, Locator } from '@playwright/test';

export class ProfilePage {
    readonly page: Page;
    readonly nicknameLink: Locator;
    readonly bioLink: Locator;
    readonly dobLink: Locator;
    readonly locationLink: Locator;
    readonly nicknameValue: Locator;
    readonly bioValue: Locator;
    readonly dobValue: Locator;
    readonly locationValue: Locator;
    readonly dialog: Locator;
    readonly nicknameInput: Locator;
    readonly bioInput: Locator;
    readonly dobInput: Locator;
    readonly countrySelect: Locator;
    readonly citySelect: Locator;
    readonly bioError: Locator;
    readonly saveButton: Locator;
    readonly cancelButton: Locator;
    readonly alertMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nicknameLink = page.getByTestId('profile-nickname-link');
        this.bioLink = page.getByTestId('profile-bio-link');
        this.dobLink = page.getByTestId('profile-dob-link');
        this.locationLink = page.getByTestId('profile-location-link');
        this.nicknameValue = page.getByTestId('profile-nickname-link-value');
        this.bioValue = page.getByTestId('profile-bio-link-value');
        this.dobValue = page.getByTestId('profile-dob-link-value');
        this.locationValue = page.getByTestId('profile-location-link-value');
        this.dialog = page.getByRole('dialog');
        this.nicknameInput = page.getByLabel('Nickname', { exact: true });
        this.bioInput = page.getByLabel('Bio', { exact: true });
        this.dobInput = page.getByLabel('Date of birth', { exact: true });
        this.countrySelect = page.getByLabel('Country');
        this.citySelect = page.getByLabel('City');
        this.bioError = page.locator('#bio-error');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.alertMessage = page.locator('role=alert');
    }

    async goto() {
        await this.page.goto('/settings/profile');
    }
}