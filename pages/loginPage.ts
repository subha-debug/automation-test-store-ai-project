import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(loginName: string, password: string): Promise<void> {
    await locators.login.loginName(this.page).fill(loginName);
    await locators.login.password(this.page).fill(password);
    await locators.login.submit(this.page).click();
  }

  async expectError(): Promise<void> {
    await locators.login.error(this.page).waitFor({ state: 'visible' });
  }
}
