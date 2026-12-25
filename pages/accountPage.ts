import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export class AccountPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await locators.account.accountLink(this.page).click();
  }

  async openEdit(): Promise<void> {
    await locators.account.editLink(this.page).click();
  }

  async openPassword(): Promise<void> {
    await locators.account.passwordLink(this.page).click();
  }

  async openAddresses(): Promise<void> {
    await locators.account.addressLink(this.page).click();
  }

  async openWishlist(): Promise<void> {
    await locators.account.wishlistLink(this.page).click();
  }

  async openHistory(): Promise<void> {
    await locators.account.historyLink(this.page).click();
  }

  async editDetails(firstName: string, lastName: string): Promise<void> {
    await locators.account.firstName(this.page).fill(firstName);
    await locators.account.lastName(this.page).fill(lastName);
    await locators.account.submit(this.page).click();
  }

  async changePassword(
    currentPassword: string,
    password: string,
    confirmPassword: string,
  ): Promise<void> {
    await locators.account
      .currentPassword(this.page)
      .fill(currentPassword);
    await locators.account.password(this.page).fill(password);
    await locators.account
      .confirmPassword(this.page)
      .fill(confirmPassword);
    await locators.account.submit(this.page).click();
  }

  async editAddress(
    address: string,
    city: string,
    postcode: string,
  ): Promise<void> {
    await locators.account.addressEdit(this.page).click();
    await locators.account.addressField(this.page).fill(address);
    await locators.account.cityField(this.page).fill(city);
    await locators.account.postcodeField(this.page).fill(postcode);
    await locators.account.submit(this.page).click();
  }

  async addAddress(
    address: string,
    city: string,
    country: string,
    zone: string,
    postcode: string,
  ): Promise<void> {
    await locators.account.addressAdd(this.page).click();
    await locators.account.addressField(this.page).fill(address);
    await locators.account.cityField(this.page).fill(city);
    await locators.account.countryField(this.page).selectOption({
      label: country,
    });
    await locators.account.zoneField(this.page).selectOption({
      label: zone,
    });
    await locators.account.postcodeField(this.page).fill(postcode);
    await locators.account.submit(this.page).click();
  }

  async deleteAddress(): Promise<void> {
    await locators.account.addressDelete(this.page).click();
  }

  async setDefaultAddress(): Promise<void> {
    await locators.account.addressEdit(this.page).click();
    await locators.account.defaultField(this.page).check();
    await locators.account.submit(this.page).click();
  }
}
