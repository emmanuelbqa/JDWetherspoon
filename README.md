# JD Wetherspoon Automation Framework

TypeScript Playwright Cucumber framework with a single test case that tests pub selection functionality with reporter integrated.
Initial task was to select a table and navigate to the menu, however this appears to be broken on the web but only works in the app. The pub selection process does not complete with the confirmation pop up. 

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

```bash
npm test
```

After tests complete, an HTML report is automatically generated in the `reports/` directory. The report link will be displayed at the end of the test execution.

## Project Structure

```
features/
├── support/
│   ├── world.ts              # Cucumber world context
│   ├── hooks.ts              # Before/After hooks
│   ├── BrowserClass.ts       # Browser management
│   └── reporter.ts           # HTML report generator
├── pageobjects/
│   ├── BasePage.ts           # Base page class
│   ├── TermsAndConditionsPage.ts
│   ├── ChooseLocationPage.ts
│   ├── BrowseAllPubsPage.ts
│   └── PubDetailsPage.ts
├── step-definitions/
│   └── pub-selection.steps.ts
└── pub-selection.feature
```

## Technologies

- TypeScript
- Playwright
- Cucumber 
- Page Object Model
