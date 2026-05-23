# Loop Technical Evaluation – Playwright Test Suite

Data-driven Playwright test suite written in TypeScript covering all 6 Kanban board scenarios from the evaluation brief.

## Project structure

```
loop-technical-evaluation/
├── tests/
│   ├── pages/
│   │   ├── loginPage.ts      # POM: login screen interactions
│   │   └── boardPage.ts      # POM: Kanban board interactions & assertions
│   ├── types.ts              # Shared TypeScript interfaces
│   ├── testData.json         # Single source of truth for all test scenarios
│   └── kanban.spec.ts        # Test file that iterates over testData.json
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json
└── package.json
```

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers (first-time only)
npx playwright install chromium

# 3. (Optional) Type-check without running tests
npm run typecheck
```

## Running tests

```bash
# Run all 6 scenarios headlessly (default, fastest)
npm test

# Run with a visible browser window (great for local debugging)
npm run test:headed

# Run in Playwright's interactive debug mode (step through each action)
npm run test:debug

# Open the HTML report after a run
npm run test:report
```

## How it works

### Data-driven design

All test scenarios are defined as plain JSON objects in `tests/testData.json`. Each object maps to one `TestScenario`:

```ts
interface TestScenario {
  testName: string;
  project: string;          // Sidebar nav item
  taskTitle: string;        // Card title to find
  expectedColumn: KanbanColumn;  // "To Do" | "In Progress" | "Done"
  expectedTags: TagLabel[]; // All tags that must appear on the card
}
```

`kanban.spec.ts` loops over the array and creates one Playwright `test()` for each object. **Adding a new test case = adding one JSON object.**

### Page Object Model

- **LoginPage** – navigates to `/`, fills credentials, clicks submit, confirms successful auth.
- **BoardPage** – navigates to a project, scopes card lookups to the correct column, asserts tag presence.

### Parallelism

Tests run fully in parallel (`fullyParallel: true`). Each scenario gets its own browser context and independent login session – there is no shared state.

## Edge cases covered

| Edge case | How it is handled |
|-----------|------------------|
| Login never completes | `actionTimeout` / `navigationTimeout` surface a clear error |
| Sidebar renders as `<button>` instead of `<a>` | `navigateToProject()` falls back from role=link to role=button |
| Column containers have varying CSS / no `data-testid` | `getColumnContainer()` tries multiple selector strategies |
| Card in wrong column passes column check | Lookup is scoped **inside** the column container, not board-wide |
| Tags partially match (e.g. "Feature" matches "Feature Request") | `exact: true` on `getByText()` prevents false positives |
| Empty testData.json | Runtime guard throws a descriptive error before any test runs |
| New test scenarios needed | Add one JSON object – zero code changes |
