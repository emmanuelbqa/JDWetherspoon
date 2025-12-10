import { Page, chromium } from '@playwright/test';

export class BrowserClass {
  async launchBrowser(): Promise<Page> {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    return await context.newPage();
  }

  async cleanup(page: Page): Promise<void> {
    if (!page) return;

    await page.evaluate(() => {
      (globalThis as any).localStorage?.clear();
      (globalThis as any).sessionStorage?.clear();
    });
    await page.context().clearCookies();
    await page.close();
    await page.context().close();
    await page.context().browser()?.close();
  }
}

