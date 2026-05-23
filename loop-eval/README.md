# Loop Technical Evaluation – Playwright Test Suite

Data-driven Playwright test suite in TypeScript covering 6 Kanban board scenarios.

## Project Structure


├── tests/
│   ├── pages/
│   │   ├── loginPage.ts       # Login page interactions
│   │   └── boardPage.ts       # Kanban board interactions and assertions
│   ├── types.ts               # Shared TypeScript interfaces
│   ├── testData.json          # Test scenarios data source
│   └── kanban.spec.ts         # Main test file
├── playwright.config.ts
├── tsconfig.json
└── package.json


## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# View HTML report
npm run test:report
```

## Approach

All 6 test scenarios are defined in `testData.json`. The test file loops over them and generates one test per scenario — no code duplication. Adding a new test case only requires adding a new JSON object.

Each test:
1. Logs into the demo app
2. Navigates to the correct project
3. Verifies the task is in the expected column
4. Verifies all required tags are present on the task card



