export const product = {
  id: 4,
  name: 'Robot Building Kit',
  search: 'robot',
  price: 64.99
} as const;

export const address = {
  fullName: 'Counterflow Shopper',
  phone: '9876543210',
  line1: '12 Test Street',
  city: 'Hyderabad',
  country: 'IN',
  state: 'Telangana',
  zip: '500016'
} as const;

export const card = {
  success: '4242 4242 4242 4242',
  declined: '4000 0000 0000 0002'
} as const;

export function money(value: string | null): number {
  return Number((value ?? '').replace(/[^0-9.-]/g, ''));
}
