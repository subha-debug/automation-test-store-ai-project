import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  zone: string;
  postcode: string;
  loginName: string;
  password: string;
  confirmPassword: string;
}

export class RegistrationPage {
  constructor(private readonly page: Page) {}

  async register(data: RegistrationData): Promise<void> {
    await locators.registration.firstName(this.page).fill(data.firstName);
    await locators.registration.lastName(this.page).fill(data.lastName);
    await locators.registration.email(this.page).fill(data.email);
    await locators.registration.address(this.page).fill(data.address);
    await locators.registration.city(this.page).fill(data.city);
    await locators.registration.country(this.page).selectOption({
      label: data.country,
    });
    await locators.registration.zone(this.page).selectOption({
      label: data.zone,
    });
    await locators.registration.postcode(this.page).fill(data.postcode);
    await locators.registration.loginName(this.page).fill(data.loginName);
    await locators.registration.password(this.page).fill(data.password);
    await locators.registration
      .confirmPassword(this.page)
      .fill(data.confirmPassword);
    await locators.registration.agree(this.page).check();
    await locators.registration.submit(this.page).click();
  }

  async submitBlank(): Promise<void> {
    await locators.registration.submit(this.page).click();
  }
}
