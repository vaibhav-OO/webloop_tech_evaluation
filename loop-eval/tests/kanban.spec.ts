/**
 * kanban.spec.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Data-driven Playwright test suite for the Loop Technical Evaluation.
 *
 * Design decisions
 * ────────────────
 * 1. Single source of truth: all test cases live in testData.json.
 *    Adding a new scenario = adding one JSON object. Zero code changes needed.
 *
 * 2. Page Object Model (POM): LoginPage and BoardPage encapsulate selectors
 *    and actions. Tests stay declarative and readable.
 *
 * 3. test.describe.configure({ mode: "parallel" }) lets Playwright run all
 *    scenarios concurrently, each with its own browser context and login
 *    session – no shared state between tests.
 *
 * 4. Credentials are stored in a single constant so they are easy to move to
 *    an .env file / CI secret if the app gains real auth in the future.
 */

import { test, expect } from "@playwright/test";
import scenarios from "./testData.json";
import type { TestScenario } from "./types";
import { LoginPage } from "./pages/loginPage";
import { BoardPage } from "./pages/boardPage";

// ── Auth constants ────────────────────────────────────────────────────────────
// In a real project these would come from process.env to keep secrets out of
// source control. For this evaluation the creds are provided in the brief.
const CREDENTIALS = {
  username: "admin",
  password: "password123",
} as const;

// ── Type-assert the imported JSON array ───────────────────────────────────────
// JSON imports are typed as `any[]` by default; casting ensures every object is
// validated against TestScenario at compile time.
const testScenarios = scenarios as TestScenario[];

// ── Guard: catch an empty/missing data file at runtime ───────────────────────
if (testScenarios.length === 0) {
  throw new Error(
    "testData.json is empty – no scenarios to run. " +
    "Check that the file exists and contains at least one scenario object."
  );
}

// ── Test suite ────────────────────────────────────────────────────────────────
test.describe("Loop Demo App – Kanban board scenarios", () => {
  // Each scenario gets its own isolated browser context (parallelism-safe)
  test.describe.configure({ mode: "parallel" });

  for (const scenario of testScenarios) {
    /**
     * Destructure here so the test title and body can reference plain variables
     * rather than going through `scenario.*` repeatedly.
     */
    const {
      testName,
      project,
      taskTitle,
      expectedColumn,
      expectedTags,
    } = scenario;

    test(testName, async ({ page }) => {
      // ── Step 1: Login ──────────────────────────────────────────────────────
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);

      // ── Step 2: Navigate to the correct project ───────────────────────────
      const boardPage = new BoardPage(page);
      await boardPage.navigateToProject(project);

      // ── Step 3: Verify the task is in the expected column ─────────────────
      await boardPage.assertTaskInColumn(taskTitle, expectedColumn);

      // ── Step 4: Verify all required tags are present on the card ──────────
      await boardPage.assertTaskTags(taskTitle, expectedTags);
    });
  }
});
