import { BasePage } from './BasePage';

export class PubDetailsPage extends BasePage {
  constructor(page: BasePage['page']) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    await this.page.waitForLoadState('networkidle');
    return this.page.url().includes('/pub-finder/');
  }
}
