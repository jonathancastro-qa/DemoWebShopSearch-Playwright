import { Page, Locator, expect } from '@playwright/test';

export class ResultsPage {
  readonly page: Page;
  readonly resultItems: Locator;
  readonly noResultsMessage: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.resultItems = page.locator('.product-item');
    this.noResultsMessage = page.getByText('No products were found that matched your criteria.');
    this.sortDropdown = page.locator('select#products-orderby');
  }

  async expectResultsLoaded(minCount = 1) {
    await expect(this.resultItems.first()).toBeVisible();
    const count = await this.resultItems.count();
    expect(count).toBeGreaterThanOrEqual(minCount);
  }

  async getAllResultTitles(): Promise<string[]> {
    const titles = this.page.locator('.product-item .product-title a');
    return titles.allInnerTexts();
  }

  async expectSomeTitlesContain(term: string) {
    const titles = await this.getAllResultTitles();
    expect(titles.length).toBeGreaterThan(0);
    const lowerTerm = term.toLowerCase();
    const someContain = titles.some(t => t.toLowerCase().includes(lowerTerm));
    expect(someContain).toBeTruthy();
  }

  async applySortByNameAscending() {
    await this.sortDropdown.selectOption({ label: 'Name: A to Z'});
  }

  async expectNoResults() {
    await expect(this.noResultsMessage).toBeVisible();
    await expect(this.noResultsMessage)
    .toHaveText('No products were found that matched your criteria.');
    await expect(this.resultItems).toHaveCount(0);
  }
}

