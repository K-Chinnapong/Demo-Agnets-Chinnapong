# Volume discount on orders

As a sales rep, I want orders over 100 units to get a 5% discount on the subtotal.

## Acceptance criteria

- Given 100 units, discount is 0
- Given 101 units, discount is 5% of subtotal
- Items marked "net price" never get a discount
- Total is rounded to 2 decimals, half-up

Out of scope: customer-specific price lists
