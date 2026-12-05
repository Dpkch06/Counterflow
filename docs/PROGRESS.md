# Counterflow progress

Updated 5 December 2026.

## Completed

- **Successful order placement:** a customer finds the Robot Building Kit, submits checkout, sees the confirmation, and finds the order in history.
- **Declined payment recovery:** a declined card creates no order and leaves the cart intact. Retrying with a valid card creates one order and clears the cart.
- **Address validation:** missing required address fields show field errors, keep checkout on the address step, preserve the cart, and create no order.
- **Reusable setup:** each test receives a unique shopper and authenticated browser state. Page objects hold repeated selectors and user actions. API helpers prepare and verify server state.
- **CI:** Node 24 type-checks the project and runs the three Chromium tests against a pinned VORTEX checkout in legacy in-memory mode. The latest verified [GitHub Actions run passed all three tests](https://github.com/Dpkch06/Counterflow/actions/runs/47519611465).

## Next

1. Add payment-field validation and terms acceptance checks to checkout.
2. Add cart validation for quantity limits and invalid coupons.
3. Keep the order workflow and cart workflow focused, with each failure assertion checking that rejected actions do not create unwanted state.

PostgreSQL and the public VORTEX demo remain outside the test target. Payment and cart checks are planned, not yet implemented.
