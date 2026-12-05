# Counterflow

Playwright tests for one VORTEX customer journey: finding a product, validating checkout, placing an order, and recovering from a declined payment.

Counterflow is a separate test project. It prepares a pinned copy of [VORTEX](https://github.com/panigrahi-shubham/vortex-automation-playground), runs it locally in legacy in-memory mode, and drives it with Playwright. It does not test the public demo or use PostgreSQL.

## Run locally

Requirements: Node.js 24.x, npm, and Git.

```bash
npm ci
npm run setup:vortex
npx playwright install chromium
npm run typecheck
npm test
```

Playwright starts VORTEX on `http://127.0.0.1:3000`. The global setup checks that VORTEX reports in-memory storage before the tests run. The suite creates a fresh shopper for each case, so it does not depend on a shared account or cart.

## Progress to date

- A customer searches for the Robot Building Kit, checks out, and finds the placed order in order history.
- A declined payment leaves the cart intact and creates no order. The customer can retry with a valid card and place exactly one order.
- Missing required address fields show validation errors, keep checkout on the address step, and leave the cart unchanged.

Fixtures create isolated shoppers. Page objects hold repeated selectors and user actions. The test bodies keep the workflow and its expected results visible.

## Next work

Continue checkout coverage with payment-field validation and terms acceptance. Then cover cart validation, including invalid quantities and coupon failures. Add cases one at a time and keep them in the local in-memory VORTEX setup.

See [the progress log](docs/PROGRESS.md) for the completed checks and CI status.

## Reports

Playwright keeps a trace, screenshot, and video when a test fails. View the HTML report with:

```bash
npm run report
```

GitHub Actions runs the type check and browser suite on pushes and pull requests, then uploads the Playwright report.

Verified run: [3 tests passed in GitHub Actions](https://github.com/Dpkch06/Counterflow/actions/runs/47519611465).

See [the project plan](docs/PROJECT_PLAN.md) for scope and acceptance criteria.
