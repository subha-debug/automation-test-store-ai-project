import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class CartPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await locators.cart.cartLink(this.page).click();
  }

  async setQuantity(quantity: string): Promise<void> {
    await locators.cart.quantity(this.page).fill(quantity);
  }

  async update(): Promise<void> {
    await locators.cart.update(this.page).click();
  }

  async remove(): Promise<void> {
    await locators.cart.remove(this.page).click();
  }

  async checkout(): Promise<void> {
    await locators.cart.checkout(this.page).click();
  }
}
