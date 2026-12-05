import { expect, type Page } from '@playwright/test';

export class ShopPage {
  constructor(private readonly page: Page) {}

  async search(term: string): Promise<void> {
    await this.page.goto('/shop');
    const grid = this.page.getByTestId('product-grid');
    await expect(grid).toHaveAttribute('aria-busy', 'false');
    const search = this.page.getByRole('searchbox', { name: 'Search products' });
    await search.fill(term);
    await search.press('Enter');
    await expect(grid).toHaveAttribute('aria-busy', 'false');
  }

  async addToCart(productName: string): Promise<void> {
    const card = this.page.getByTestId('product-card').filter({
      has: this.page.getByTestId('product-name').getByText(productName, { exact: true })
    });
    await card.getByRole('button', { name: `Add ${productName} to cart` }).click();
  }
}
