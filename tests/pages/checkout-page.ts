import { expect, type Page } from '@playwright/test';
import { address, card } from '../support/test-data';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  currentStep() {
    return this.page.getByRole('list', { name: 'Checkout progress' }).locator('[aria-current="step"]');
  }

  field(label: string) {
    return this.page.getByLabel(label, { exact: true });
  }

  error(field: string) {
    return this.page.getByTestId(`${field}-error`);
  }

  async fillAddress(): Promise<void> {
    await this.field('Full name').fill(address.fullName);
    await this.field('Phone').fill(address.phone);
    await this.field('Address line 1').fill(address.line1);
    await this.field('City').fill(address.city);
    await this.field('Country').selectOption({ label: 'India' });
    await this.field('State / region').selectOption(address.state);
    await this.field('Postal code').fill(address.zip);
  }

  async continueToDelivery(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue to delivery' }).click();
  }

  async continueToPayment(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue to payment' }).click();
  }

  async fillPayment(number: string = card.success): Promise<void> {
    await this.page.getByLabel('Card number', { exact: true }).fill(number);
    await this.page.getByLabel('Expiry (MM/YY)', { exact: true }).fill('12/30');
    await this.page.getByLabel('CVV', { exact: true }).fill('123');
    await this.page.getByLabel('Name on card', { exact: true }).fill(address.fullName);
  }

  async continueToReview(): Promise<void> {
    await this.page.getByRole('button', { name: 'Review order' }).click();
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('checkbox', { name: /I agree to the terms of sale/ }).check();
    await this.page.getByRole('button', { name: /Place order/ }).click();
  }

  async expectStep(step: string): Promise<void> {
    await expect(this.currentStep()).toHaveText(step);
  }
}
