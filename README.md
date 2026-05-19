# Playwright Test Automation Project

A modern test automation framework built with [Playwright](https://playwright.dev) and TypeScript.

## Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation
```bash
npm install
```

### Run Tests
```bash
# Run all tests
npm test

# Run tests with browser visible
npm run test:headed

# Debug mode
npm run test:debug

# Interactive UI mode
npm run test:ui

# View HTML report
npm run test:report
```

## Project Structure
```
.
├── tests/              # Test files (.spec.ts)
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Project dependencies
└── README.md          # This file
```

## Writing Tests

Create a new test file in the `tests/` directory:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

## Browsers
Tests run against:
- Chromium
- Firefox
- WebKit

## Documentation
- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)

## License
ISC
