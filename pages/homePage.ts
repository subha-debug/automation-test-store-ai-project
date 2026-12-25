import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class HomePage {
  constructor(readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openLogin(): Promise<void> {
    await locators.home.loginOrRegister(this.page).click();
  }

  async openRegistration(): Promise<void> {
    await locators.registration.createAccount(this.page).click();
  }

  async search(term: string): Promise<void> {
    await locators.home.searchInput(this.page).fill(term);
    await locators.home.searchButton(this.page).click();
  }

  async openCategory(name: string): Promise<void> {
    await locators.home
      .categoryMenu(this.page)
      .getByRole('link', { name, exact: false })
      .first()
      .click();
  }

  async switchCurrency(code: 'USD' | 'EUR' | 'GBP'): Promise<void> {
    await locators.home.currencyDropdown(this.page).click();
    await locators.currency.option(this.page, code).click();
  }

  async logout(): Promise<void> {
    await locators.home.logoutLink(this.page).click();
  }
}
