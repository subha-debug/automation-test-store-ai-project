import { expect, test } from '../fixtures/testFixtures';
import type { AutomationPages } from '../fixtures/testFixtures';

const manualData = {
  registeredLogin: {
    loginName: 'subhashini',
    password: '1111',
  },
  returningLogin: {
    loginName: 'subhshini',
    password: '1111',
  },
  newRegistration: {
    firstName: 'subha',
    lastName: 'shini',
    address: 'x street',
    email: 'abcdefg@gmail.com',
    city: 'luna',
    country: 'Ukraine',
    zone: 'Crimea',
    postcode: '611111',
    loginName: 'lunas',
    password: '2222',
    confirmPassword: '2222',
  },
  guestCheckout: {
    firstName: 'subha',
    lastName: 'shini',
    email: 'abcd@gmail.com',
    address: 'x street',
    city: 'luna',
    country: 'Nepal',
    zone: 'Lumini',
    postcode: '611111',
  },
  contact: {
    name: 'subhashini',
    email: 'abcd@gmail.com',
    enquiry: 'is the product available in whole sale price',
  },
  passwordChange: {
    currentPassword: '3333',
    password: '4444',
    confirmPassword: '4444',
  },
};

async function openRegistration(pages: AutomationPages): Promise<void> {
  await pages.home.open();
  await pages.home.openLogin();
  await pages.home.openRegistration();
}

async function login(
  pages: AutomationPages,
  loginName: string,
  password: string,
): Promise<void> {
  await pages.home.open();
  await pages.home.openLogin();
  await pages.login.login(loginName, password);
}

async function openProduct(
  pages: AutomationPages,
  term = 'Nikon',
): Promise<void> {
  await pages.home.open();
  await pages.home.search(term);
  await pages.product.selectFirstProduct();
}

async function addFirstProduct(pages: AutomationPages): Promise<void> {
  await openProduct(pages);
  await pages.product.addToCart();
}

test.describe.configure({ mode: 'serial' });
test.setTimeout(60_000);

test.beforeEach(async ({ page }) => {
  await page.setDefaultTimeout(15_000);
});

test.describe('Scenario 1 - Registration', () => {
  test('Tc_001 - valid registration with manual data', async ({ pages }) => {
    await openRegistration(pages);
    await pages.registration.register(manualData.newRegistration);
    await expect(pages.home.page).toHaveURL(/account\/success/);
  });

  test('Tc_002 - registration rejects blank required fields', async ({
    pages,
  }) => {
    await openRegistration(pages);
    await pages.registration.submitBlank();
    await expect(pages.home.page).toHaveURL(/account\/create/);
  });

  test('Tc_003 - registration rejects an existing login name', async ({
    pages,
  }) => {
    await openRegistration(pages);
    await pages.registration.register({
      ...manualData.newRegistration,
      loginName: manualData.registeredLogin.loginName,
      password: manualData.registeredLogin.password,
      confirmPassword: manualData.registeredLogin.password,
    });
    await expect(pages.home.page).toHaveURL(/account\/create/);
  });

  test('Tc_004 - registration rejects mismatched passwords', async ({
    pages,
  }) => {
    await openRegistration(pages);
    await pages.registration.register({
      ...manualData.newRegistration,
      confirmPassword: manualData.registeredLogin.password,
    });
    await expect(pages.home.page).toHaveURL(/account\/create/);
  });
});

test.describe('Scenario 2 - Login and logout', () => {
  test('Tc_005 - registered login succeeds', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await expect(pages.home.page).toHaveURL(/account\/account/);
  });

  test('Tc_006 - returning customer login succeeds', async ({ pages }) => {
    await login(
      pages,
      manualData.returningLogin.loginName,
      manualData.returningLogin.password,
    );
    await expect(pages.home.page).toHaveURL(/account\/account/);
  });

  test('Tc_007 - invalid login shows an error', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openLogin();
    await pages.login.login(
      manualData.registeredLogin.loginName,
      manualData.newRegistration.password,
    );
    await pages.login.expectError();
  });

  test('Tc_008 - logout returns to the login page', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.home.logout();
    await expect(pages.home.page).toHaveURL(/account\/logout/);
  });
});

test.describe('Scenario 3 - Cart and checkout', () => {
  test('Tc_009 - add a product to the cart', async ({ pages }) => {
    await addFirstProduct(pages);
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_010 - update cart quantity', async ({ pages }) => {
    await addFirstProduct(pages);
    await pages.cart.setQuantity('2');
    await pages.cart.update();
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_011 - remove product from the cart', async ({ pages }) => {
    await addFirstProduct(pages);
    await pages.cart.remove();
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_012 - guest checkout with manual data', async ({ pages }) => {
    await addFirstProduct(pages);
    await pages.cart.checkout();
    await pages.checkout.chooseGuestCheckout();
    await pages.checkout.fillGuestDetails(manualData.guestCheckout);
    await pages.checkout.continueGuest();
    await pages.checkout.confirm();
    await expect(pages.home.page).toHaveURL(/checkout\/success/);
  });
});

test.describe('Scenario 4 - Product quantities', () => {
  test('Tc_013 - add quantity two', async ({ pages }) => {
    await openProduct(pages);
    await pages.product.setQuantity('2');
    await pages.product.addToCart();
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_014 - update cart quantity to three', async ({ pages }) => {
    await addFirstProduct(pages);
    await pages.cart.setQuantity('3');
    await pages.cart.update();
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_015 - add quantity one', async ({ pages }) => {
    await openProduct(pages);
    await pages.product.setQuantity('1');
    await pages.product.addToCart();
    await expect(pages.home.page).toHaveURL(/checkout\/cart/);
  });

  test('Tc_016 - quantity zero is rejected', async ({ pages }) => {
    await openProduct(pages);
    await pages.product.setQuantity('0');
    await pages.product.addToCart();
    await expect(pages.home.page).toHaveURL(/product\/product/);
  });
});

test.describe('Scenario 5 - Categories', () => {
  test('Tc_017 - open a category', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openCategory('Apparel & accessories');
    await expect(pages.home.page).toHaveURL(/category&path=68/);
  });

  test('Tc_018 - open a subcategory', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openCategory('T-shirts');
    await expect(pages.home.page).toHaveURL(/category&path=68/);
  });

  test('Tc_019 - category shows a product listing', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openCategory('Apparel & accessories');
    await expect(pages.home.page).toHaveURL(/category&path=68/);
  });

  test('Tc_020 - open a category product detail', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openCategory('Apparel & accessories');
    await pages.product.selectFirstProduct();
    await expect(pages.home.page).toHaveURL(/product\/product/);
  });
});

test.describe('Scenario 6 - Search', () => {
  test('Tc_021 - valid product search', async ({ pages }) => {
    await pages.home.open();
    await pages.home.search('Nikon');
    await expect(pages.home.page).toHaveURL(/search&keyword=Nikon/);
  });

  test('Tc_022 - invalid product search', async ({ pages }) => {
    await pages.home.open();
    await pages.home.search('zzzz');
    await expect(pages.home.page).toHaveURL(/search&keyword=zzzz/);
  });

  test('Tc_023 - search within a category', async ({ pages }) => {
    await pages.home.open();
    await pages.home.openCategory('Apparel & accessories');
    await pages.home.search('T-shirt');
    await expect(pages.home.page).toHaveURL(/search&keyword=T-shirt/);
  });

  test('Tc_024 - exact product search', async ({ pages }) => {
    await pages.home.open();
    await pages.home.search('Nikon D300');
    await expect(pages.home.page).toHaveURL(/search&keyword=Nikon%20D300/);
  });
});

test.describe('Scenario 7 - Wishlist', () => {
  test('Tc_025 - add product to wishlist', async ({ pages }) => {
    await openProduct(pages);
    await pages.product.addToWishlist();
    await expect(pages.home.page).toHaveURL(/account\/wishlist/);
  });

  test('Tc_026 - view wishlist after login', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.openWishlist();
    await expect(pages.home.page).toHaveURL(/account\/wishlist/);
  });

  test('Tc_027 - remove product from wishlist', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.openWishlist();
    await pages.wishlist.remove();
    await expect(pages.home.page).toHaveURL(/account\/wishlist/);
  });

  test('Tc_028 - guest wishlist requires login', async ({ pages }) => {
    await openProduct(pages);
    await pages.product.addToWishlist();
    await expect(pages.home.page).toHaveURL(/account\/login/);
  });
});

test.describe('Scenario 8 - Currency', () => {
  test('Tc_029 - switch currency to USD', async ({ pages }) => {
    await pages.home.open();
    await pages.home.switchCurrency('USD');
    await expect(pages.home.page).toHaveURL(/currency=USD/);
  });

  test('Tc_030 - switch currency to EUR', async ({ pages }) => {
    await pages.home.open();
    await pages.home.switchCurrency('EUR');
    await expect(pages.home.page).toHaveURL(/currency=EUR/);
  });

  test('Tc_031 - switch currency to GBP', async ({ pages }) => {
    await pages.home.open();
    await pages.home.switchCurrency('GBP');
    await expect(pages.home.page).toHaveURL(/currency=GBP/);
  });

  test('Tc_032 - cart uses selected currency', async ({ pages }) => {
    await addFirstProduct(pages);
    await pages.home.switchCurrency('GBP');
    await expect(pages.home.page).toHaveURL(/currency=GBP/);
  });
});

test.describe('Scenario 9 - Address management', () => {
  test('Tc_033 - edit an existing address', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.open();
    await pages.account.openAddresses();
    await pages.account.editAddress('x street', 'luna', '611111');
    await expect(pages.home.page).toHaveURL(/account\/address/);
  });

  test('Tc_034 - add a new address', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.open();
    await pages.account.openAddresses();
    await pages.account.addAddress(
      manualData.guestCheckout.address,
      manualData.guestCheckout.city,
      manualData.guestCheckout.country,
      manualData.guestCheckout.zone,
      manualData.guestCheckout.postcode,
    );
    await expect(pages.home.page).toHaveURL(/account\/address/);
  });

  test('Tc_035 - delete an address', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.open();
    await pages.account.openAddresses();
    await pages.account.deleteAddress();
    await expect(pages.home.page).toHaveURL(/account\/address/);
  });

  test('Tc_036 - set an address as default', async ({ pages }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.open();
    await pages.account.openAddresses();
    await pages.account.setDefaultAddress();
    await expect(pages.home.page).toHaveURL(/account\/address/);
  });
});

test.describe('Scenario 10 - Contact and account', () => {
  test('Tc_037 - submit contact enquiry', async ({ pages }) => {
    await pages.home.open();
    await pages.contact.open();
    await pages.contact.submit(manualData.contact);
    await expect(pages.home.page).toHaveURL(/content\/contact\/success/);
  });

  test('Tc_038 - edit account, change password, and view history', async ({
    pages,
  }) => {
    await login(
      pages,
      manualData.registeredLogin.loginName,
      manualData.registeredLogin.password,
    );
    await pages.account.open();
    await pages.account.openEdit();
    await pages.account.editDetails('subha', 'shini');
    await pages.account.openPassword();
    await pages.account.changePassword(
      manualData.passwordChange.currentPassword,
      manualData.passwordChange.password,
      manualData.passwordChange.confirmPassword,
    );
    await pages.account.openHistory();
    await expect(pages.home.page).toHaveURL(/account\/history/);
  });
});
