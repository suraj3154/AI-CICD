import { type Locator, type Page } from '@playwright/test';

export class ElectronicsPage {
  readonly accessoriesLink: Locator;
  readonly featuredCategoriesHeading: Locator;
  readonly mobileAccessoriesLink: Locator;

  constructor(page: Page) {
    this.accessoriesLink = page.getByRole('link', {
      name: 'Accessories',
      exact: true,
    });
    this.featuredCategoriesHeading = page.getByRole('heading', {
      name: 'Featured categories',
    });
    this.mobileAccessoriesLink = page
      .getByRole('list', { name: 'Category' })
      .getByRole('link', { name: 'Mobile Accessories', exact: true });
  }

  async openAccessories(): Promise<void> {
    await this.accessoriesLink.click();
  }
}

export class ElectronicsAccessoriesPage {
  constructor(readonly page: Page) {}
}
