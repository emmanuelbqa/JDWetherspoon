import { Page } from '@playwright/test';
import { setWorldConstructor, World } from '@cucumber/cucumber';

export class CustomWorld extends World {
  page!: Page;
}

setWorldConstructor(CustomWorld);

