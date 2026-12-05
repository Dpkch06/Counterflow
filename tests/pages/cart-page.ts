import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/cart');
    await expect(this.page.getByTestId('cart-item').first()).toBeVisible();
  }

  item(productName: string) {
    return this.page.getByTestId('cart-item').filter({
      has: this.page.getByTestId('cart-item-name').getByText(productName, { exact: true })
    });
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Proceed to checkout' }).click();
  }

  total() {
    return this.page.getByTestId('total');
  }
}
