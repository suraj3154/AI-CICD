// spec: specs/amazon.in-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

import { AmazonHomePage } from './pages/amazon-home.page';
import { ElectronicsPage } from './pages/electronics.page';
import { MobileAccessoriesPage, MobilesPage } from './pages/mobiles.page';

test.describe('Homepage and navigation', () => {
  test('Navigates to a department and a featured subcategory', async ({ page }) => {
    const homePage = new AmazonHomePage(page);

    // 1. Open the homepage in a fresh browser context and choose Electronics from the department navigation.
    await homePage.goto();
    await homePage.openElectronics();

    const electronicsPage = new ElectronicsPage(page);
    await expect(electronicsPage.accessoriesLink).toBeVisible();

    // 2. Open Accessories from the Electronics department.
    await electronicsPage.openAccessories();
    await expect(page).toHaveURL(/1388867031/);
    await expect(page).toHaveTitle(/Electronic Accessories/);

    // 3. Repeat from a fresh homepage using Mobiles, then open Mobile Accessories.
    await homePage.goto();
    await homePage.openMobiles();

    const mobilesPage = new MobilesPage(page);
    await expect(mobilesPage.mobileAccessoriesLink).toBeVisible();
    await mobilesPage.openMobileAccessories();

    const mobileAccessoriesPage = new MobileAccessoriesPage(page);
    await expect(page).toHaveURL(/1389402031/);
    await expect(page).toHaveTitle(/Mobile Accessories/);
    await expect(mobileAccessoriesPage.mobileAccessoriesHeading).toBeVisible();
  });
});
