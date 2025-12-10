import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ChooseLocationPage extends BasePage {
  private readonly browseAllPubsButton: Locator;

  constructor(page: BasePage['page']) {
    super(page);
    this.browseAllPubsButton = page.locator('ion-button:has-text("Browse all pubs")');
  }

  async isLoaded(): Promise<boolean> {
    const title = this.page.locator('text=Choose your pub');
    return await title.isVisible();
  }

  async clickBrowseAllPubs(): Promise<void> {
    await this.browseAllPubsButton.click();
  }
}
