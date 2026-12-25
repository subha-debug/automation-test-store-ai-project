import type { Page } from '@playwright/test';
import { locators } from '../locators/locators';

export interface ContactData {
  name: string;
  email: string;
  enquiry: string;
}

export class ContactPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await locators.contact.contactLink(this.page).click();
  }

  async submit(data: ContactData): Promise<void> {
    await locators.contact.name(this.page).fill(data.name);
    await locators.contact.email(this.page).fill(data.email);
    await locators.contact.enquiry(this.page).fill(data.enquiry);
    await locators.contact.submit(this.page).click();
  }
}
