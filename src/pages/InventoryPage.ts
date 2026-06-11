import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { SortOption } from '../types';
import { step } from '../utils/decorators';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly sortSelect: Locator;
  readonly prices: Locator;
  readonly firstImage: Locator;
  readonly addBackpack: Locator;
  readonly addLight: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerBtn: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('.title');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.prices = page.locator('.inventory_item_price');
    this.firstImage = page.locator('.inventory_item_img').first();
    this.addBackpack = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.addLight = page.getByTestId('add-to-cart-sauce-labs-bike-light');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerBtn = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  @step
  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  @step
  async sort(val: SortOption): Promise<void> {
    await this.sortSelect.selectOption(val);
  }

  @step
  async addBackpackToCart(): Promise<void> {
    await this.addBackpack.click();
  }

  @step
  async addLightToCart(): Promise<void> {
    await this.addLight.click();
  }

  async hoverImg(): Promise<void> {
    await this.firstImage.hover();
  }

  async openMenu(): Promise<void> {
    await this.burgerBtn.click();
  }

  @step
  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async getPrices(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  async getItemsAs<T>(mapper: (name: string, price: number) => T): Promise<T[]> {
    const names = await this.page.locator('.inventory_item_name').allTextContents();
    const priceTexts = await this.prices.allTextContents();
    return names.map((name, i) =>
      mapper(name.trim(), parseFloat((priceTexts[i] ?? '0').replace('$', '')))
    );
  }
}
