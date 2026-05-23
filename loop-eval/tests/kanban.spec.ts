import { test, expect } from "@playwright/test";
import scenarios from "./testData.json";
import type { TestScenario } from "./types";
import { LoginPage } from "./pages/loginPage";
import { BoardPage } from "./pages/boardPage";

// Auth constants
const CREDENTIALS = {
  username: "admin",
  password: "password123",
} as const;

// Type checking
const testScenarios = scenarios as TestScenario[];

// empty/missing data file at runtime
if (testScenarios.length === 0) {
  throw new Error(
    "testData.json is empty – no scenarios to run. " +
    "Check that the file exists and contains at least one scenario object."
  );
}

// ── Test suite
test.describe("Loop Demo App – Kanban board scenarios", () => {
  test.describe.configure({ mode: "parallel" });

  for (const scenario of testScenarios) {
    const {
      testName,
      project,
      taskTitle,
      expectedColumn,
      expectedTags,
    } = scenario;

    test(testName, async ({ page }) => {
      // Login
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);

      // Navigate
      const boardPage = new BoardPage(page);
      await boardPage.navigateToProject(project);

      // column
      await boardPage.assertTaskInColumn(taskTitle, expectedColumn);

      // card
      await boardPage.assertTaskTags(taskTitle, expectedTags);
    });
  }
});
