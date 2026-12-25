import type { Page } from '@playwright/test';

export const locators = {
  home: {
    loginOrRegister: (page: Page) =>
      page.getByRole('link', { name: /login or register/i }),
    searchInput: (page: Page) =>
      page.getByRole('textbox', { name: /search/i }),
    searchButton: (page: Page) =>
      page.locator('#search_form button[type="submit"]'),
    categoryMenu: (page: Page) =>
      page.locator('#categorymenu'),
    currencyDropdown: (page: Page) =>
      page.locator('a[href*="currency"]').first(),
    logoutLink: (page: Page) =>
      page.getByRole('link', { name: /logout/i }),
  },
  login: {
    loginName: (page: Page) => page.locator('#loginFrm_loginname'),
    password: (page: Page) => page.locator('#loginFrm_password'),
    submit: (page: Page) =>
      page.locator('#loginFrm button[type="submit"]'),
    error: (page: Page) => page.locator('.alert-error'),
  },
  registration: {
    createAccount: (page: Page) =>
      page.locator('a[href*="account/create"]'),
    firstName: (page: Page) => page.locator('#AccountFrm_firstname'),
    lastName: (page: Page) => page.locator('#AccountFrm_lastname'),
    email: (page: Page) => page.locator('#AccountFrm_email'),
    address: (page: Page) => page.locator('#AccountFrm_address_1'),
    city: (page: Page) => page.locator('#AccountFrm_city'),
    country: (page: Page) => page.locator('#AccountFrm_country_id'),
    zone: (page: Page) => page.locator('#AccountFrm_zone_id'),
    postcode: (page: Page) => page.locator('#AccountFrm_postcode'),
    loginName: (page: Page) => page.locator('#AccountFrm_loginname'),
    password: (page: Page) => page.locator('#AccountFrm_password'),
    confirmPassword: (page: Page) =>
      page.locator('#AccountFrm_confirm'),
    agree: (page: Page) => page.locator('#AccountFrm_agree'),
    submit: (page: Page) =>
      page.locator('button[title="Continue"]'),
  },
  product: {
    addToCart: (page: Page) =>
      page.locator('a.cart, button.cart, button[title="Add to Cart"]').first(),
    quantity: (page: Page) =>
      page.locator('input[name="quantity"]').first(),
    wishlist: (page: Page) =>
      page.locator('a[href*="wishlist"]').first(),
    productLinks: (page: Page) =>
      page.locator('div.thumbnail a[href*="product/product"]'),
  },
  cart: {
    cartLink: (page: Page) =>
      page.getByRole('link', { name: /cart/i }).first(),
    quantity: (page: Page) =>
      page.locator('input[name^="quantity"]').first(),
    update: (page: Page) =>
      page.locator('button[title="Update"], button[type="submit"]').filter({
        hasText: /update/i,
      }),
    remove: (page: Page) =>
      page.locator('a[href*="remove"], i.fa-trash-o').first(),
    checkout: (page: Page) =>
      page.locator('#cart_checkout1, button[title="Checkout"]').first(),
    cartContent: (page: Page) => page.locator('.contentpanel'),
  },
  checkout: {
    guestRadio: (page: Page) =>
      page.locator('#accountFrm_accountguest'),
    continue: (page: Page) =>
      page.locator('#accountFrm button[type="submit"], #checkout_btn').first(),
    firstName: (page: Page) => page.locator('#guestFrm_firstname'),
    lastName: (page: Page) => page.locator('#guestFrm_lastname'),
    email: (page: Page) => page.locator('#guestFrm_email'),
    address: (page: Page) => page.locator('#guestFrm_address_1'),
    city: (page: Page) => page.locator('#guestFrm_city'),
    country: (page: Page) => page.locator('#guestFrm_country_id'),
    zone: (page: Page) => page.locator('#guestFrm_zone_id'),
    postcode: (page: Page) => page.locator('#guestFrm_postcode'),
    guestSubmit: (page: Page) =>
      page.locator('#guestFrm button[type="submit"]'),
    confirm: (page: Page) => page.locator('#checkout_btn'),
  },
  account: {
    accountLink: (page: Page) =>
      page.getByRole('link', { name: /account/i }).first(),
    editLink: (page: Page) =>
      page.locator('a[href*="account/edit"]'),
    passwordLink: (page: Page) =>
      page.locator('a[href*="account/password"]'),
    addressLink: (page: Page) =>
      page.locator('a[href*="account/address"]'),
    wishlistLink: (page: Page) =>
      page.locator('a[href*="account/wishlist"]'),
    historyLink: (page: Page) =>
      page.locator('a[href*="account/history"]'),
    firstName: (page: Page) => page.locator('#AccountFrm_firstname'),
    lastName: (page: Page) => page.locator('#AccountFrm_lastname'),
    email: (page: Page) => page.locator('#AccountFrm_email'),
    telephone: (page: Page) => page.locator('#AccountFrm_telephone'),
    currentPassword: (page: Page) =>
      page.locator('#PasswordFrm_current_password'),
    password: (page: Page) => page.locator('#PasswordFrm_password'),
    confirmPassword: (page: Page) =>
      page.locator('#PasswordFrm_confirm'),
    submit: (page: Page) =>
      page.locator('button[title="Continue"]'),
    addressEdit: (page: Page) =>
      page.locator('a[href*="address/update"]').first(),
    addressAdd: (page: Page) =>
      page.locator('a[href*="address/create"]'),
    addressDelete: (page: Page) =>
      page.locator('a[href*="address/delete"]').first(),
    addressForm: (page: Page) => page.locator('#AddressFrm'),
    addressField: (page: Page) =>
      page.locator('#AddressFrm_address_1'),
    cityField: (page: Page) => page.locator('#AddressFrm_city'),
    countryField: (page: Page) =>
      page.locator('#AddressFrm_country_id'),
    zoneField: (page: Page) => page.locator('#AddressFrm_zone_id'),
    postcodeField: (page: Page) =>
      page.locator('#AddressFrm_postcode'),
    defaultField: (page: Page) =>
      page.locator('#AddressFrm_default'),
  },
  contact: {
    contactLink: (page: Page) =>
      page.locator('a[href*="content/contact"]'),
    name: (page: Page) => page.locator('#ContactUsFrm_first_name'),
    email: (page: Page) => page.locator('#ContactUsFrm_email'),
    enquiry: (page: Page) => page.locator('#ContactUsFrm_enquiry'),
    submit: (page: Page) =>
      page.locator('button[title="Submit"]'),
  },
  currency: {
    option: (page: Page, code: string) =>
      page.locator(`a[href*="currency=${code}"]`).first(),
  },
  wishlist: {
    productLink: (page: Page) =>
      page.locator('a[href*="wishlist"]').first(),
    remove: (page: Page) =>
      page.locator('a[href*="remove"]').first(),
  },
};
