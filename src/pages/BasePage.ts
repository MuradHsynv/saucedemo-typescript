import { Page } from '@playwright/test';
import { IPage } from '../types';

export abstract class BasePage implements IPage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  abstract goto(): Promise<void>;

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
