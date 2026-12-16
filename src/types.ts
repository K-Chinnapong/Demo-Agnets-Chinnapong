export interface Order {
  units: number;
  unitPrice: number;
  netPrice: boolean;
}

export interface Discount {
  /** 0.05 means 5% */
  rate: number;
  amount: number;
  /** Subtotal minus discount, rounded to 2 decimals, half-up */
  total: number;
}
