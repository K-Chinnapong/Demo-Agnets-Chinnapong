import type { Order } from './types';

export function subtotal(order: Order): number {
  if (!Number.isInteger(order.units) || order.units < 1) {
    throw new RangeError('units must be a whole number of 1 or more');
  }
  return order.units * order.unitPrice;
}

export function formatMoney(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
