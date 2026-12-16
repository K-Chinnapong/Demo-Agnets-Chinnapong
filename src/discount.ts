import type { Discount, Order } from './types';

// Issue #42: the page already calls this function. The rule is not written yet.
export function calcDiscount(_order: Order): Discount {
  throw new Error('calcDiscount not implemented');
}
