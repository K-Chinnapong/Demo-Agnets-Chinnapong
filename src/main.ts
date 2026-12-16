import { calcDiscount } from './discount';
import { formatMoney, subtotal } from './money';
import type { Order } from './types';

const PRODUCTS: Record<string, Pick<Order, 'unitPrice' | 'netPrice'>> = {
  bracket: { unitPrice: 10, netPrice: false },
  cable: { unitPrice: 24, netPrice: true },
};

const form = document.querySelector<HTMLFormElement>('#order')!;
const quantity = document.querySelector<HTMLInputElement>('#quantity')!;
const row = document.querySelector<HTMLElement>('#discount-row')!;
const message = document.querySelector<HTMLElement>('#message')!;

function show(id: string, text: string): void {
  document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!.textContent = text;
}

function render(): void {
  const product = String(new FormData(form).get('product'));
  const order: Order = { units: quantity.valueAsNumber, ...PRODUCTS[product] };
  show('subtotal', formatMoney(subtotal(order)));
  try {
    const { rate, amount, total } = calcDiscount(order);
    show('discount', `${(rate * 100).toFixed(2)}%`);
    show('discount-amount', amount > 0 ? `-${formatMoney(amount)}` : formatMoney(0));
    show('total', formatMoney(total));
    row.className = rate > 0 ? 'on' : '';
    message.textContent = rate > 0 ? 'Volume discount applied.' : 'No discount on this order.';
  } catch (error) {
    show('discount', '');
    show('discount-amount', 'Not built yet');
    show('total', formatMoney(subtotal(order)));
    row.className = 'missing';
    message.textContent = (error as Error).message;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  render();
});
render();
