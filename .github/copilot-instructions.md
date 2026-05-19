# Playwright Project Setup Instructions

## Project Overview
This is a Playwright test automation project set up with TypeScript support.

## Key Features
- Playwright testing framework with TypeScript
- Configured for Chromium, Firefox, and WebKit browsers
- HTML test reports
- Sample test cases included

## Getting Started

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

### Running Tests
- Run all tests: `npm test`
- Run tests in headed mode: `npm run test:headed`
- Debug tests: `npm run test:debug`
- Run tests in UI mode: `npm run test:ui`
- View test report: `npm run test:report`

### Test Structure
- Tests are located in the `tests/` directory
- Use `.spec.ts` extension for test files
- Each test file contains one or more test cases

### Configuration
- Playwright configuration: `playwright.config.ts`
- TypeScript configuration: `tsconfig.json`
- Project dependencies: `package.json`

## Development Workflow
1. Create new test files in `tests/` directory
2. Run tests locally using `npm run test:headed` to see interactions
3. Use `npm run test:ui` for interactive test development
4. Check reports with `npm run test:report`
