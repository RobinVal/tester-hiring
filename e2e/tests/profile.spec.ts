import { test, expect } from '../fixtures';

test.describe('Profile Settings Tests', () => {

    test.beforeEach(async ({ loggedInPage, profilePage }) => {
    });

    // --- NICKNAME TESTS ---
    test('should open nickname modal via direct URL', async ({ page, profilePage }) => {
        test.fail(true, 'BUG: Direct URL navigation does not open the modal as per spec');
        await page.goto('/settings/profile/nickname');
        await expect(profilePage.dialog).toBeVisible();
    });

    test('should open nickname modal via UI click', async ({ page, profilePage }) => {
        await profilePage.nicknameLink.click();
        await expect(profilePage.dialog).toBeVisible();
        await expect(page).toHaveURL(/.*\/settings\/profile\/nickname/);
    });

    test('should validate empty nickname on blur', async ({ profilePage }) => {
        await profilePage.nicknameLink.click();
        await profilePage.nicknameInput.fill('');
        await profilePage.nicknameInput.blur();
        await expect(profilePage.alertMessage.first()).toBeVisible();
    });

    test('should successfully update nickname and show toast notification', async ({ page, profilePage }) => {
        await profilePage.nicknameLink.click();
        await profilePage.nicknameInput.clear();
        await profilePage.nicknameInput.fill('TesterAutomat');
        await profilePage.saveButton.click();

        await expect(profilePage.dialog).toBeHidden();
        const toast = page.getByText('Nickname updated');
        await expect(toast).toBeVisible();
        await expect(profilePage.nicknameValue).toHaveText('TesterAutomat');
    });

    // --- BIO TESTS ---
    test('should open bio modal via direct URL', async ({ page, profilePage }) => {
        test.fail(true, 'BUG: Direct URL navigation does not open the modal as per spec');
        await page.goto('/settings/profile/bio');
        await expect(profilePage.dialog).toBeVisible();
    });

    test('should open bio modal via UI click', async ({ page, profilePage }) => {
        await profilePage.bioLink.click();
        await expect(profilePage.dialog).toBeVisible();
        await expect(page).toHaveURL(/.*\/settings\/profile\/bio/);
    });

    test('should show error when bio is less than 10 characters', async ({ profilePage }) => {
        await profilePage.bioLink.click();
        await profilePage.bioInput.clear();
        await profilePage.bioInput.fill('123456789');
        await profilePage.bioInput.blur();

        await expect(profilePage.alertMessage.first()).toContainText('Bio must be at least 10 characters');
    });

    test('should show error when bio is more than 300 characters', async ({ profilePage }) => {
        await profilePage.bioLink.click();
        await profilePage.bioInput.clear();
        const invalidLongText = 'a'.repeat(301);
        await profilePage.bioInput.fill(invalidLongText);
        await profilePage.bioInput.blur();

        await expect(profilePage.alertMessage.first()).toContainText('Bio must be at most 300 characters');
    });

    test('should successfully update bio', async ({ profilePage }) => {
        await profilePage.bioLink.click();
        await profilePage.bioInput.clear();
        await profilePage.bioInput.fill('TestingBio');
        await profilePage.saveButton.click();

        await expect(profilePage.dialog).toBeHidden();
        await expect(profilePage.bioValue).toHaveText('TestingBio');
    });

    // --- DATE OF BIRTH TESTS ---
    test('should open date of birth modal via direct URL', async ({ page, profilePage }) => {
        await page.goto('/settings/profile/date-of-birth');
        await expect(profilePage.dialog).toBeVisible();
        await expect(profilePage.dobInput).toBeVisible();
    });

    test('should validate future date of birth with generic under-18 message', async ({ profilePage }) => {
        test.fail(true, 'UX BUG: Future dates should have a specific "cannot be in the future" message');
        await profilePage.dobLink.click();
        await profilePage.dobInput.clear();
        await profilePage.dobInput.fill('2050-01-01');
        await profilePage.dobInput.blur();

        const errorMessage = profilePage.alertMessage.first();
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('Date of birth cannot be in the future');
    });

    test('should validate user under 18 years old', async ({ profilePage }) => {
        await profilePage.dobLink.click();
        await profilePage.dobInput.clear();
        await profilePage.dobInput.fill('2015-01-01');
        await profilePage.dobInput.blur();

        const errorMessage = profilePage.alertMessage.first();
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('You must be at least 18 years old');
    });

    test('should successfully update date of birth', async ({ profilePage }) => {
        await profilePage.dobLink.click();
        await profilePage.dobInput.clear();
        await profilePage.dobInput.fill('1990-05-15');
        await profilePage.saveButton.click();

        await expect(profilePage.dialog).toBeHidden();
        await expect(profilePage.dobValue).toContainText('1990');
    });

    // --- LOCATION TESTS ---
    test('should validate empty city when country is selected', async ({ profilePage }) => {
        await profilePage.locationLink.click();
        await profilePage.countrySelect.selectOption({ label: 'Germany' });
        await profilePage.citySelect.focus();
        await profilePage.citySelect.blur();

        await expect(profilePage.alertMessage.first()).toBeVisible();
    });

    test('should successfully update location', async ({ profilePage }) => {
        await profilePage.locationLink.click();
        await profilePage.countrySelect.selectOption({ label: 'Germany' });
        await profilePage.citySelect.selectOption({ label: 'Hamburg' });
        await profilePage.saveButton.click();

        await expect(profilePage.dialog).toBeHidden();
        await expect(profilePage.locationValue).toContainText('Hamburg');
        await expect(profilePage.locationValue).toContainText('Germany');
    });

    test('should populate previously saved location data when reopening modal', async ({ profilePage }) => {
        test.fail(true, 'BUG-123: City dropdown is not populated with saved data on modal reopen');

        await profilePage.locationLink.click();
        await profilePage.countrySelect.selectOption({ label: 'Germany' });
        await profilePage.citySelect.selectOption({ label: 'Hamburg' });
        await profilePage.saveButton.click();

        await expect(profilePage.dialog).toBeHidden();
        await expect(profilePage.locationValue).toContainText('Hamburg');
        await expect(profilePage.locationValue).toContainText('Germany');

        await profilePage.locationLink.click();

        const selectedCountry = await profilePage.countrySelect.evaluate((el: HTMLSelectElement) => el.options[el.selectedIndex].text);
        expect(selectedCountry).toBe('Germany');

        const selectedCity = await profilePage.citySelect.evaluate((el: HTMLSelectElement) => el.options[el.selectedIndex].text);
        expect(selectedCity).toBe('Hamburg');
    });

    test('should open location modal via direct URL', async ({ page, profilePage }) => {
        await page.goto('/settings/profile/location');
        await expect(profilePage.dialog).toBeVisible();
        await expect(profilePage.countrySelect).toBeVisible();
        await expect(profilePage.citySelect).toBeVisible();
    });
});