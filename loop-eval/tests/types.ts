/**
 * types.ts
 * Shared TypeScript types for the data-driven test suite.
 */

/** The possible Kanban column names in the demo app */
export type KanbanColumn = "To Do" | "In Progress" | "Done";

/** The possible tag labels used in the demo app */
export type TagLabel =
  | "Feature"
  | "High Priority"
  | "Bug"
  | "Design";

/** Represents a single data-driven test scenario */
export interface TestScenario {
  /** Human-readable name shown in the Playwright test report */
  testName: string;

  /** The project section to navigate to (e.g. "Web Application") */
  project: string;

  /** The task card title to look for on the board */
  taskTitle: string;

  /** Which Kanban column the task must appear in */
  expectedColumn: KanbanColumn;

  /** All tags that must be present on the task card */
  expectedTags: TagLabel[];
}
