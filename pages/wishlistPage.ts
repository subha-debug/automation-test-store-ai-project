import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class WishlistPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await locators.wishlist.productLink(this.page).click();
  }

  async remove(): Promise<void> {
    await locators.wishlist.remove(this.page).click();
  }
}
