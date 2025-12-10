import { BasePage } from './BasePage';

export class BrowseAllPubsPage extends BasePage {
  constructor(page: BasePage['page']) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    const title = this.page.locator('text=Browse all pubs');
    return await title.isVisible();
  }

  async selectPub(pubName: string): Promise<void> {
    const pubLink = this.page.locator(`text=${pubName}`).first();
    await pubLink.click();
  }
}
