// spec: specs/amazon.in-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Homepage and navigation', () => {
  test('Loads the Amazon India homepage with primary shopping controls', async ({ page }) => {
    // 1. Open https://www.amazon.in/ in a fresh browser context.
    await page.goto('https://www.amazon.in/');
    await expect(page).toHaveURL('https://www.amazon.in/');
    await expect(page).toHaveTitle(/Amazon\.in/);

    // 2. Inspect the primary header and navigation.
    await expect(page.getByRole('link', { name: 'Amazon.in' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Delivering to .* Update location/ })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Select the department you want to search in' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: 'Search Amazon.in' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Choose a language for shopping in Amazon India/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Hello, sign in Account & Lists/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Returns & Orders' })).toBeVisible();
    await expect(page.getByRole('link', { name: /^\d+ items in cart$/ })).toBeVisible();

    // 3. Inspect the main content and footer.
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Amazon India Home' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back to top' })).toBeVisible();
  });
});
