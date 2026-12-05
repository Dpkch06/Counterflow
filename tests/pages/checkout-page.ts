import { expect, type Page } from '@playwright/test';
import { address, card } from '../support/test-data';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  currentStep() {
    return this.page.getByRole('list', { name: 'Checkout progress' }).locator('[aria-current="step"]');
  }

  async fillAddress(): Promise<void> {
    await this.page.getByLabel('Full name', { exact: true }).fill(address.fullName);
    await this.page.getByLabel('Phone', { exact: true }).fill(address.phone);
    await this.page.getByLabel('Address line 1', { exact: true }).fill(address.line1);
    await this.page.getByLabel('City', { exact: true }).fill(address.city);
    await this.page.getByLabel('Country', { exact: true }).selectOption({ label: 'India' });
    await this.page.getByLabel('State / region', { exact: true }).selectOption(address.state);
    await this.page.getByLabel('Postal code', { exact: true }).fill(address.zip);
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
