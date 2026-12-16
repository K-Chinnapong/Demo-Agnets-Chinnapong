# Background for issue #42

Sales reps enter orders on the Order desk page. Large orders should get a volume discount, so reps stop calculating it by hand.

- The discount depends on the number of units in the order.
- Some products are sold at a net price that was already negotiated. They never get another discount.
- Finance rounds the total to 2 decimals, half-up. $86.355 becomes $86.36.
- Customer-specific price lists are a separate project.

`src/main.ts` already calls `calcDiscount` in `src/discount.ts` and shows the result.
