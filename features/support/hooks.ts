import { Before, After, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { BrowserClass } from './BrowserClass';
import { generateReport } from './reporter';

setDefaultTimeout(60 * 1000);

const browserClass = new BrowserClass();

Before(async function () {
  this.page = await browserClass.launchBrowser();
});

After(async function () {
  if (this.page) {
    await browserClass.cleanup(this.page);
  }
});

AfterAll(async function () {
  await generateReport();
});

