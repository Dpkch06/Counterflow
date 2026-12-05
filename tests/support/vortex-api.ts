import { randomBytes } from 'node:crypto';
import { expect, type APIRequestContext } from '@playwright/test';

export type Shopper = {
  token: string;
  profile: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export class VortexApi {
  constructor(private readonly request: APIRequestContext) {}

  async createShopper(): Promise<Shopper> {
    const username = `cf_${randomBytes(5).toString('hex')}`;
    const password = 'Counterflow123!';
    const registration = await this.request.post('/api/register', {
      data: {
        username,
        email: `${username}@counterflow.test`,
        name: 'Counterflow Shopper',
        password,
        confirmPassword: password,
        acceptTerms: true
      }
    });
    expect(registration.status(), await registration.text()).toBe(201);

    const login = await this.request.post('/api/login', { data: { username, password } });
    expect(login.status(), await login.text()).toBe(200);
    const body: unknown = await login.json();
    if (!isRecord(body) || typeof body.token !== 'string' || !isRecord(body.user)) {
      throw new Error('VORTEX login returned an unexpected response.');
    }

    return { token: body.token, profile: body.user };
  }

  async addProduct(shopper: Shopper, productId: number, quantity = 1): Promise<void> {
    const response = await this.request.post('/api/cart', {
      headers: { Authorization: `Bearer ${shopper.token}` },
      data: { productId, qty: quantity }
    });
    expect(response.status(), await response.text()).toBe(201);
  }

  async cartItemCount(shopper: Shopper): Promise<number> {
    const response = await this.request.get('/api/cart', {
      headers: { Authorization: `Bearer ${shopper.token}` }
    });
    expect(response.status(), await response.text()).toBe(200);
    const body: unknown = await response.json();
    if (!isRecord(body) || typeof body.count !== 'number') {
      throw new Error('VORTEX cart returned an unexpected response.');
    }
    return body.count;
  }

  async orderCount(shopper: Shopper): Promise<number> {
    const response = await this.request.get('/api/orders', {
      headers: { Authorization: `Bearer ${shopper.token}` }
    });
    expect(response.status(), await response.text()).toBe(200);
    const body: unknown = await response.json();
    if (!Array.isArray(body)) throw new Error('VORTEX orders returned an unexpected response.');
    return body.length;
  }
}
