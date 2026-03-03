import { test, expect } from '../fixtures';

test.describe('Responsive & Navigation Tests', () => {

    // ==========================================
    // 1. DESKTOP TESTS
    // ==========================================
    test.describe('Desktop Viewport', () => {

        test.beforeEach(async ({ loggedInPage }) => {
        });

        test('should navigate between pages using sidebar', async ({ page }) => {
            const hamburgerBtn = page.getByRole('button', { name: 'Open menu' });
            await expect(hamburgerBtn).toBeHidden();

            await page.getByRole('link', { name: 'Account' }).click();
            await page.waitForURL('**/settings/account');
            await expect(page).toHaveURL(/.*\/settings\/account/);

            await page.getByRole('link', { name: 'Profile' }).click();
            await page.waitForURL('**/settings/profile');
            await expect(page).toHaveURL(/.*\/settings\/profile/);
        });

        test('should highlight the active navigation item', async ({ page }) => {
            const profileLink = page.getByRole('link', { name: 'Profile' });
            const accountLink = page.getByRole('link', { name: 'Account' });

            await expect(profileLink).toHaveAttribute('aria-current', 'page');
            await expect(accountLink).not.toHaveAttribute('aria-current', 'page');

            await accountLink.click();

            await expect(accountLink).toHaveAttribute('aria-current', 'page');
            await expect(profileLink).not.toHaveAttribute('aria-current', 'page');
        });
    });

    // ==========================================
    // 2. MOBILE TESTS
    // ==========================================
    test.describe('Mobile Viewport', () => {
        test.use({ viewport: { width: 375, height: 812 } });

        test.beforeEach(async ({ loggedInPage }) => {

        });

        test('should toggle mobile menu and navigate', async ({ page }) => {
            const hamburgerBtn = page.getByRole('button', { name: /Open menu|Close menu/ });
            const navSidebar = page.locator('#sidebar-nav');
            const accountLink = page.getByRole('link', { name: 'Account' });

            await expect(hamburgerBtn).toBeVisible();
            await expect(navSidebar).toHaveClass(/.*-translate-x-full.*/);

            await hamburgerBtn.click();

            await expect(navSidebar).toHaveClass(/.*translate-x-0.*/);
            await expect(hamburgerBtn).toHaveAttribute('aria-label', 'Close menu');

            await accountLink.click();
            await page.waitForURL('**/settings/account');

            await expect(page).toHaveURL(/.*\/settings\/account/);
            await expect(navSidebar).toHaveClass(/.*-translate-x-full.*/);
            await expect(hamburgerBtn).toHaveAttribute('aria-label', 'Open menu');
        });

        test('should close mobile menu by clicking on the dark overlay', async ({ page }) => {
            const hamburgerBtn = page.getByRole('button', { name: 'Open menu' });
            const navSidebar = page.locator('#sidebar-nav');
            await hamburgerBtn.click();

            await expect(navSidebar).toHaveClass(/.*translate-x-0.*/);

            const overlay = page.locator('.bg-black\\/30');
            await overlay.click({ position: { x: 320, y: 10 } });

            await expect(navSidebar).toHaveClass(/.*-translate-x-full.*/);
        });
    });

});