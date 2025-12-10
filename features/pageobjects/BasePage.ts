import { Page } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;
  protected readonly url: string = 'https://order.jdwetherspoon.com/venue';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'load' });
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForSelector('body', { state: 'visible' });
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }
}
