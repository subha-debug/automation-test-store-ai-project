import { test as base } from '@playwright/test';
import { AccountPage } from '../pages/accountPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { ContactPage } from '../pages/contactPage';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { ProductPage } from '../pages/productPage';
import { RegistrationPage } from '../pages/registrationPage';
import { WishlistPage } from '../pages/wishlistPage';

export interface AutomationPages {
  home: HomePage;
  login: LoginPage;
  registration: RegistrationPage;
  product: ProductPage;
  cart: CartPage;
  checkout: CheckoutPage;
  account: AccountPage;
  contact: ContactPage;
  wishlist: WishlistPage;
}

export const test = base.extend<{ pages: AutomationPages }>({
  pages: async ({ page }, use) => {
    await use({
      home: new HomePage(page),
      login: new LoginPage(page),
      registration: new RegistrationPage(page),
      product: new ProductPage(page),
      cart: new CartPage(page),
      checkout: new CheckoutPage(page),
      account: new AccountPage(page),
      contact: new ContactPage(page),
      wishlist: new WishlistPage(page),
    });
  },
});

export { expect } from '@playwright/test';
