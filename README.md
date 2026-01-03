# Playwright CucumberJS

A practice project created to brush up on **CucumberJS** with **Playwright TypeScript** for UI and API test automation.

This framework is inspired by [cucumber-playwright](https://github.com/Tallyb/cucumber-playwright).

## 📋 Overview

This project demonstrates best practices for behavior-driven development (BDD) test automation using:

- **Playwright**: Modern, reliable browser automation
- **CucumberJS**: BDD framework for writing human-readable test scenarios
- **TypeScript**: Type-safe development with full IDE support
- **Node.js**: JavaScript runtime environment

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 14
- **npm** or **yarn**

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Running Tests

Run all tests:

```bash
npm test
```

Run tests in parallel (2 workers):

```bash
npm run test:parallel
```

Run tests with a specific tag:

```bash
npm run only  # runs tests tagged with @only
```

Run tests in debug mode:

```bash
npm run debug
```

Run tests with video recording:

```bash
npm run video
```

Run specific features:

```bash
npm run all  # runs all features
```

## 📂 Project Structure

```
playwright-cucumber/
├── features/              # Gherkin feature files (.feature)
│   └── home.feature       # Example feature file
├── src/
│   ├── steps/             # Step definitions for Gherkin scenarios
│   ├── support/           # Support utilities and configuration
│   │   ├── config.ts      # Playwright and environment configuration
│   │   ├── custom-world.ts # Custom Cucumber World for context
│   │   └── common-hooks.ts # Hooks (before, after, etc.)
│   └── utils/             # Helper utilities and functions
├── reports/               # Generated test reports
├── screenshots/           # Captured screenshots
├── cucumber.js            # CucumberJS configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies and scripts
└── .env                   # Environment variables
```

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:parallel` | Run tests in parallel (2 workers) |
| `npm run only` | Run tests tagged with `@only` |
| `npm run build` | Format, lint, compile, and validate |
| `npm run format` | Format code with Prettier |
| `npm run lint` | Lint code with ESLint |
| `npm run debug` | Run tests in Playwright debug mode |
| `npm run video` | Run tests with video recording |
| `npm run report` | Open the HTML test report |
| `npm run snippets` | Generate step definition snippets |
| `npm run steps-usage` | Show step usage across features |
| `npm run docker` | Run tests in Docker container |
| `npm run allure` | Serve Allure test reports |

## 🔧 Configuration

### Playwright Configuration

Edit [`src/support/config.ts`](src/support/config.ts) to configure:

- **Browser**: Chrome, Firefox, WebKit (default: Chromium)
- **Headless Mode**: Run headlessly or with visible browser
- **Slowmo**: Slow down execution for observation
- **Tracing**: Capture execution traces for debugging

### Environment Variables

Create a `.env` file in the project root:

```env
BROWSER=chromium
PWVIDEO=0
USE_ALLURE=0
```

- `BROWSER`: Browser to use (chromium, firefox, webkit)
- `PWVIDEO`: Record videos (0 or 1)
- `USE_ALLURE`: Generate Allure reports (0 or 1)

## 🧪 Writing Tests

### Feature Files

Create `.feature` files in the `features/` directory using Gherkin syntax:

```gherkin
Feature: Home page functionality

  Scenario: User navigates to home page
    Given User navigates to the home page
    Then page title is "The Internet"
```

### Step Definitions

Create step definitions in `src/steps/`:

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('User navigates to {string}', async function (url) {
  await this.page.goto(url);
});

Then('page title is {string}', async function (expectedTitle) {
  const title = await this.page.title();
  expect(title).toBe(expectedTitle);
});
```

## 📊 Reports

### HTML Report

Generated at `reports/report.html` after test execution. View with:

```bash
npm run report
```

### Allure Report

Generate Allure reports by setting `USE_ALLURE=1` in `.env`:

```bash
npm run allure
```

## 🎯 Key Features

- ✅ BDD approach with Gherkin syntax
- 🔍 Full TypeScript support with strict type checking
- 📱 Cross-browser testing (Chromium, Firefox, WebKit)
- 🎬 Video recording for failed tests
- 📸 Screenshot capture support
- 🐳 Docker support for CI/CD pipelines
- 📊 Multiple reporting formats (HTML, JSON, Allure)
- 🔄 Parallel test execution
- 🐛 Debug mode with Inspector
- 📝 Code formatting and linting

## 💡 Best Practices

- Use page objects or helper utilities in `src/utils/`
- Keep feature files focused on business logic
- Use step definitions for implementation details
- Leverage hooks for setup/teardown logic
- Use tags (`@focus`, `@skip`, `@only`) for test filtering

## 🔗 References

- [Playwright Documentation](https://playwright.dev/)
- [CucumberJS Documentation](https://cucumber.io/docs/cucumber/)
- [Gherkin Syntax Guide](https://cucumber.io/docs/gherkin/)
- [Inspiration: cucumber-playwright](https://github.com/Tallyb/cucumber-playwright)

## 📄 License

ISC

---

**Created by**: Shiv Jirwankar

**Last Updated**: January 2026
