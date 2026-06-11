import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { step } from '../utils/decorators';

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly errorMsg: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginBtn = page.getByTestId('login-button');
    this.errorMsg = page.getByTestId('error');
  }

  @step
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  @step
  async login(user: string, pass: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async getError(): Promise<string | null> {
    return this.errorMsg.textContent();
  }
}
