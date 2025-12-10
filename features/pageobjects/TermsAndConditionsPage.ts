import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TermsAndConditionsPage extends BasePage {
  private readonly termsCheckbox: Locator;
  private readonly privacyCheckbox: Locator;
  private readonly proceedButton: Locator;

  constructor(page: BasePage['page']) {
    super(page);
    this.termsCheckbox = page.locator('ion-checkbox').first();
    this.privacyCheckbox = page.locator('ion-checkbox').nth(1);
    this.proceedButton = page.locator('ion-button:has-text("Proceed")');
  }

  async isLoaded(): Promise<boolean> {
    return await this.proceedButton.isVisible();
  }

  async acceptTermsAndConditions(): Promise<void> {
    await this.termsCheckbox.click();
    await this.privacyCheckbox.click();
  }

  async clickProceed(): Promise<void> {
    await this.proceedButton.click();
  }
}
