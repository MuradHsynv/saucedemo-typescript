import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartAction } from '../types';
import { step } from '../utils/decorators';

export class CartPage extends BasePage {
  readonly cartItemNames: Locator;
  readonly continueShoppingBtn: Locator;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItemNames = page.getByTestId('inventory-item-name');
    this.continueShoppingBtn = page.getByTestId('continue-shopping');
    this.checkoutBtn = page.getByTestId('checkout');
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  async getCartItems(): Promise<string[]> {
    return this.cartItemNames.allTextContents();
  }

  @step
  async removeItem(itemName: string): Promise<void> {
    const slug = itemName.toLowerCase().replace(/\s+/g, '-');
    const removeBtn = this.page.getByTestId(`remove-${slug}`);
    if ((await removeBtn.count()) === 0) {
      throw new Error(`Item "${itemName}" not found in cart.`);
    }
    await removeBtn.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutBtn.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingBtn.click();
  }

  @step
  async perform(action: CartAction): Promise<void> {
    if (action === 'checkout') {
      await this.checkoutBtn.click();
    } else {
      await this.continueShoppingBtn.click();
    }
  }
}
