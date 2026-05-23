/**
 * loginPage.ts
 * Page Object Model for the Login screen.
 */

import { Page, expect } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
    await this.page.waitForSelector("input", { timeout: 15_000 });
  }

  async login(username: string, password: string): Promise<void> {
    // Username: try label → placeholder → first input
    const usernameField =
        (await this.page.getByLabel(/username/i).count()) > 0
            ? this.page.getByLabel(/username/i)
            : (await this.page.getByPlaceholder(/username/i).count()) > 0
                ? this.page.getByPlaceholder(/username/i)
                : this.page.locator("input").nth(0);

    // Password: try label → placeholder → type="password"
    const passwordField =
        (await this.page.getByLabel(/password/i).count()) > 0
            ? this.page.getByLabel(/password/i)
            : (await this.page.getByPlaceholder(/password/i).count()) > 0
                ? this.page.getByPlaceholder(/password/i)
                : this.page.locator('input[type="password"]').first();

    // Submit: try named button → type="submit"
    const submitButton =
        (await this.page.getByRole("button", { name: /sign.?in|log.?in|submit/i }).count()) > 0
            ? this.page.getByRole("button", { name: /sign.?in|log.?in|submit/i })
            : this.page.locator('button[type="submit"]').first();

    await usernameField.fill(username);
    await passwordField.fill(password);
    await submitButton.click();

    // Wait for sidebar/nav to confirm successful login
    await this.page.waitForSelector("nav, aside, [class*='sidebar'], [class*='nav']", {
      timeout: 15_000,
    });
  }
}