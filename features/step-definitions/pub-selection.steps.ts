import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BasePage } from '../pageobjects/BasePage';
import { TermsAndConditionsPage } from '../pageobjects/TermsAndConditionsPage';
import { ChooseLocationPage } from '../pageobjects/ChooseLocationPage';
import { BrowseAllPubsPage } from '../pageobjects/BrowseAllPubsPage';
import { PubDetailsPage } from '../pageobjects/PubDetailsPage';

let basePage: BasePage;
let termsAndConditionsPage: TermsAndConditionsPage;
let chooseLocationPage: ChooseLocationPage;
let browseAllPubsPage: BrowseAllPubsPage;
let pubDetailsPage: PubDetailsPage;

Given('I navigate to the Wetherspoon web app', async function () {
  basePage = new BasePage(this.page);
  await basePage.navigate();
});

When('I accept the terms and conditions', async function () {
  termsAndConditionsPage = new TermsAndConditionsPage(this.page);
  
  const isTermsPage = await termsAndConditionsPage.isLoaded().catch(() => false);
  if (isTermsPage) {
    await termsAndConditionsPage.acceptTermsAndConditions();
    await termsAndConditionsPage.clickProceed();
    await termsAndConditionsPage.waitForPageLoad();
  }
});

When('I choose to browse all pubs', async function () {
  chooseLocationPage = new ChooseLocationPage(this.page);
  
  const isLocationPage = await chooseLocationPage.isLoaded().catch(() => false);
  if (isLocationPage) {
    await chooseLocationPage.clickBrowseAllPubs();
    await chooseLocationPage.waitForPageLoad();
  }
});

When('I select {string} pub', async function (pubName: string) {
  browseAllPubsPage = new BrowseAllPubsPage(this.page);
  
  const isBrowsePage = await browseAllPubsPage.isLoaded().catch(() => false);
  if (isBrowsePage) {
    await browseAllPubsPage.selectPub(pubName);
    await browseAllPubsPage.waitForPageLoad();
  }
});

Then('Pub Details page is displayed', async function () {
  pubDetailsPage = new PubDetailsPage(this.page);
  const isLoaded = await pubDetailsPage.isLoaded();
  expect(isLoaded).toBe(true);
});

