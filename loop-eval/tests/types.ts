export type KanbanColumn = "To Do" | "In Progress" | "Done";

export type TagLabel =
  | "Feature"
  | "High Priority"
  | "Bug"
  | "Design";

export interface TestScenario {
  testName: string;
  project: string;
  taskTitle: string;
  expectedColumn: KanbanColumn;
  expectedTags: TagLabel[];
}
