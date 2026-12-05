import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { ShopPage } from '../pages/shop-page';
import { VortexApi, type Shopper } from './vortex-api';

type Fixtures = {
  apiContext: APIRequestContext;
  vortex: VortexApi;
  shopper: Shopper;
  shopPage: ShopPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Fixtures>({
  apiContext: async ({ playwright, baseURL }, use) => {
    if (!baseURL) throw new Error('Counterflow requires its local VORTEX base URL.');
    const context = await playwright.request.newContext({ baseURL });
    await use(context);
    await context.dispose();
  },
  vortex: async ({ apiContext }, use) => use(new VortexApi(apiContext)),
  shopper: async ({ vortex }, use) => use(await vortex.createShopper()),
  storageState: async ({ shopper, baseURL }, use) => {
    if (!baseURL) throw new Error('Counterflow requires its local VORTEX base URL.');
    await use({
      cookies: [],
      origins: [{
        origin: new URL(baseURL).origin,
        localStorage: [
          { name: 'shoplab.cookies', value: 'accepted' },
          { name: 'shoplab.token', value: shopper.token },
          { name: 'shoplab.user', value: JSON.stringify(shopper.profile) }
        ]
      }]
    });
  },
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page))
});

export { expect };
