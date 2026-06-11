import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutInfo } from '../types';
import { step } from '../utils/decorators';

export class CheckoutPage extends BasePage {
  readonly checkoutBtn: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly errorMsg: Locator;
  readonly finishBtn: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutBtn = page.getByTestId('checkout');
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueBtn = page.getByTestId('continue');
    this.errorMsg = page.getByTestId('error');
    this.finishBtn = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async goto(): Promise<void> {
    await this.page.goto('/checkout-step-one.html');
  }

  @step
  async startCheckout(): Promise<void> {
    await this.checkoutBtn.click();
    await this.page.waitForURL(/checkout-step-one/);
  }

  @step
  async fillInfo(info: CheckoutInfo): Promise<void> {
    await this.firstName.fill(info.firstName);
    await this.lastName.fill(info.lastName);
    await this.postalCode.fill(info.postalCode);
  }

  async typeInfo(info: CheckoutInfo): Promise<void> {
    await this.firstName.pressSequentially(info.firstName, { delay: 20 });
    await this.lastName.pressSequentially(info.lastName, { delay: 20 });
    await this.postalCode.pressSequentially(info.postalCode, { delay: 20 });
  }

  async continue(): Promise<void> {
    await this.continueBtn.click();
  }

  async finish(): Promise<void> {
    await this.finishBtn.click();
    await this.page.waitForURL(/checkout-complete/);
  }

  @step
  async completeCheckout(info: CheckoutInfo): Promise<void> {
    await this.fillInfo(info);
    await this.continue();
    await this.finish();
  }

  async getError(): Promise<string | null> {
    return this.errorMsg.textContent();
  }
}
