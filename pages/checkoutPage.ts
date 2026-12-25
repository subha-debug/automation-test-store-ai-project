import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export interface GuestCheckoutData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  zone: string;
  postcode: string;
}

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async chooseGuestCheckout(): Promise<void> {
    await locators.checkout.guestRadio(this.page).check();
    await locators.checkout.continue(this.page).click();
  }

  async fillGuestDetails(data: GuestCheckoutData): Promise<void> {
    await locators.checkout.firstName(this.page).fill(data.firstName);
    await locators.checkout.lastName(this.page).fill(data.lastName);
    await locators.checkout.email(this.page).fill(data.email);
    await locators.checkout.address(this.page).fill(data.address);
    await locators.checkout.city(this.page).fill(data.city);
    await locators.checkout.country(this.page).selectOption({
      label: data.country,
    });
    await locators.checkout.zone(this.page).selectOption({
      label: data.zone,
    });
    await locators.checkout.postcode(this.page).fill(data.postcode);
  }

  async continueGuest(): Promise<void> {
    await locators.checkout.guestSubmit(this.page).click();
  }

  async confirm(): Promise<void> {
    await locators.checkout.confirm(this.page).click();
  }
}
