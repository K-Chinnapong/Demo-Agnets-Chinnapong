import { expect, test } from '@playwright/test';

test('shows the subtotal for the order', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('spinbutton', { name: 'Quantity' }).fill('101');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.getByTestId('subtotal')).toHaveText('$1,010.00');
});
