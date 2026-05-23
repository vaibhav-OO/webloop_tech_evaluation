import { Page, Locator, expect } from "@playwright/test";
import type { KanbanColumn, TagLabel } from "../types";

export class BoardPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToProject(projectName: string): Promise<void> {
    const linkCount = await this.page
        .getByRole("link", { name: projectName, exact: true })
        .count();

    const buttonCount = await this.page
        .getByRole("button", { name: projectName, exact: true })
        .count();

    if (linkCount > 0) {
      await this.page.getByRole("link", { name: projectName, exact: true }).click();
    } else if (buttonCount > 0) {
      await this.page.getByRole("button", { name: projectName, exact: true }).click();
    } else {
      await this.page.getByText(projectName, { exact: true }).first().click();
    }

    await expect(
        this.page.locator("h1").filter({ hasText: projectName })
    ).toBeVisible({ timeout: 10_000 });
  }

  private getColumnContainer(columnName: KanbanColumn): Locator {
    return this.page
        .locator("h2, h3")
        .filter({ hasText: columnName })
        .locator("xpath=..")
        .first();
  }

  async assertTaskInColumn(
      taskTitle: string,
      expectedColumn: KanbanColumn
  ): Promise<void> {
    const columnContainer = this.getColumnContainer(expectedColumn);

    await expect(columnContainer).toBeVisible({ timeout: 10_000 });

    const card = columnContainer
        .locator("div, li, article, p, span")
        .filter({ hasText: taskTitle })
        .first();

    await expect(card).toBeVisible({ timeout: 10_000 });
  }

  async assertTaskTags(
      taskTitle: string,
      expectedTags: TagLabel[]
  ): Promise<void> {
    if (expectedTags.length === 0) return;

    const card = this.page
        .locator("div, li, article")
        .filter({ hasText: taskTitle })
        .first();

    await expect(card).toBeVisible({ timeout: 10_000 });

    for (const tag of expectedTags) {
      await expect(
          card.getByText(tag, { exact: true }).first()
      ).toBeVisible({ timeout: 10_000 })
      ;
    }
  }
}