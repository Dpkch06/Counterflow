import { test, expect } from './support/fixtures';
import { card, product } from './support/test-data';

test.describe('Place an order', () => {
  test('customer completes checkout and finds the order in history', async ({ page, shopper, vortex, shopPage, cartPage, checkoutPage }) => {
    await shopPage.search(product.search);
    await shopPage.addToCart(product.name);
    await expect(page.getByTestId('cart-badge')).toHaveText('1');

    await cartPage.open();
    await expect(cartPage.item(product.name)).toBeVisible();
    const total = await cartPage.total().innerText();
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL('/checkout/address');
    await checkoutPage.expectStep('Address');
    await checkoutPage.fillAddress();
    await checkoutPage.continueToDelivery();
    await checkoutPage.continueToPayment();
    await checkoutPage.fillPayment();
    await checkoutPage.continueToReview();
    await checkoutPage.expectStep('Review');
    await expect(page.getByTestId('summary-total')).toHaveText(total);

    await checkoutPage.placeOrder();
    await expect(page).toHaveURL(/\/checkout\/complete\/ORD-\d{6}$/);
    await expect(page.getByTestId('order-success')).toHaveText('Thank you for your order!');
    const orderId = await page.getByTestId('order-id').innerText();
    await expect(page.getByTestId('order-total')).toHaveText(total);
    await expect(page.getByTestId('cart-badge')).toHaveText('0');
    expect(await vortex.orderCount(shopper)).toBe(1);

    await page.getByRole('link', { name: 'View order' }).click();
    await expect(page.getByTestId('order-heading')).toHaveText(`Order ${orderId}`);
    await expect(page.getByTestId('order-status')).toHaveText('Placed');
  });

  test('declined payment preserves the cart and can be retried successfully', async ({ page, shopper, vortex, shopPage, cartPage, checkoutPage }) => {
    await shopPage.search(product.search);
    await shopPage.addToCart(product.name);
    await cartPage.open();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillAddress();
    await checkoutPage.continueToDelivery();
    await checkoutPage.continueToPayment();
    await checkoutPage.fillPayment(card.declined);
    await checkoutPage.continueToReview();
    await checkoutPage.placeOrder();

    await expect(page.getByTestId('payment-error')).toContainText('Your card was declined');
    expect(await vortex.cartItemCount(shopper)).toBe(1);
    expect(await vortex.orderCount(shopper)).toBe(0);

    await page.getByRole('link', { name: 'Use a different card' }).click();
    await checkoutPage.fillPayment(card.success);
    await checkoutPage.continueToReview();
    await checkoutPage.placeOrder();

    await expect(page.getByTestId('order-success')).toBeVisible();
    await expect(page.getByTestId('cart-badge')).toHaveText('0');
    expect(await vortex.cartItemCount(shopper)).toBe(0);
    expect(await vortex.orderCount(shopper)).toBe(1);
  });
});

test.describe('Checkout address validation', () => {
  test('required address fields block progress and preserve the cart', async ({ page, shopper, vortex, checkoutPage }) => {
    await vortex.addProduct(shopper, product.id);
    await page.goto('/checkout/address');
    await checkoutPage.expectStep('Address');
    await checkoutPage.field('Full name').clear();

    await checkoutPage.continueToDelivery();

    await expect(page).toHaveURL('/checkout/address');
    await expect(checkoutPage.error('fullName')).toHaveText('Full name is required');
    await expect(checkoutPage.error('phone')).toHaveText('Phone must be 10 digits');
    await expect(checkoutPage.error('line1')).toHaveText('Address is required');
    await expect(checkoutPage.error('city')).toHaveText('City is required');
    await expect(checkoutPage.error('country')).toHaveText('Select a country');
    await expect(checkoutPage.field('Full name')).toBeFocused();
    expect(await vortex.cartItemCount(shopper)).toBe(1);
    expect(await vortex.orderCount(shopper)).toBe(0);
  });
});
