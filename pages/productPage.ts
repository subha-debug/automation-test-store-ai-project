import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async selectFirstProduct(): Promise<void> {
    await locators.product.productLinks(this.page).first().click();
  }

  async setQuantity(quantity: string): Promise<void> {
    await locators.product.quantity(this.page).fill(quantity);
  }

  async addToCart(): Promise<void> {
    await locators.product.addToCart(this.page).click();
  }

  async addToWishlist(): Promise<void> {
    await locators.product.wishlist(this.page).click();
  }
}
