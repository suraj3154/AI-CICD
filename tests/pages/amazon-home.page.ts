import { type Locator, type Page } from '@playwright/test';

export class AmazonHomePage {
  readonly electronicsLink: Locator;
  readonly mobilesLink: Locator;
  readonly categoriesMenuButton: Locator;

  constructor(private readonly page: Page) {
    this.electronicsLink = page.getByRole('link', {
      name: 'Electronics',
      exact: true,
    });
    this.mobilesLink = page.getByRole('link', {
      name: 'Mobiles',
      exact: true,
    });
    this.categoriesMenuButton = page.getByRole('button', {
      name: 'Open All Categories Menu',
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.amazon.in/');
  }

  async openElectronics(): Promise<void> {
    await this.electronicsLink.click();
  }

  async openMobiles(): Promise<void> {
    await this.mobilesLink.click();
  }

  async openCategoriesMenu(): Promise<void> {
    await this.categoriesMenuButton.click();
  }
}
