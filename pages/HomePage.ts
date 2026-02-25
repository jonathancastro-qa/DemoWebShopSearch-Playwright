import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[id="small-searchterms"]').first();
    this.searchButton = page.locator('input[type="submit"][value="Search"]').first();
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.searchInput).toBeVisible();
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async searchWithEnter(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  async clearSearch() {
    await this.searchInput.fill('');
  }
}

