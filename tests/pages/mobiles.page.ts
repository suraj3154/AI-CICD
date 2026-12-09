import { type Locator, type Page } from '@playwright/test';

export class MobilesPage {
  readonly mobileAccessoriesLink: Locator;

  constructor(page: Page) {
    this.mobileAccessoriesLink = page.getByRole('link', {
      name: 'Mobile Accessories',
      exact: true,
    });
  }

  async openMobileAccessories(): Promise<void> {
    await this.mobileAccessoriesLink.click();
  }
}

export class MobileAccessoriesPage {
  readonly mobileAccessoriesHeading: Locator;

  constructor(readonly page: Page) {
    this.mobileAccessoriesHeading = page.getByRole('heading', {
      name: 'Mobile Accessories',
      exact: true,
    });
  }
}
