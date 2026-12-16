import { describe, expect, it } from 'vitest';
import { formatMoney, subtotal } from '../src/money';

describe('money', () => {
  it('subtotal is units times unit price', () => {
    expect(subtotal({ units: 3, unitPrice: 10, netPrice: false })).toBe(30);
  });

  it('rejects an order without units', () => {
    expect(() => subtotal({ units: 0, unitPrice: 10, netPrice: false })).toThrow(RangeError);
  });

  it('formats dollars with two decimals', () => {
    expect(formatMoney(1010)).toBe('$1,010.00');
  });
});
