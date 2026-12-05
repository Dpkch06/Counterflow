# Counterflow project plan

## Goal

Build a reviewable Playwright automation project for one VORTEX customer workflow: placing an order. Counterflow owns the tests and documentation. VORTEX is the application under test and runs locally in legacy in-memory mode.

## Decisions

- Use VORTEX instead of building another demo app.
- Keep the initial scope to the order-placement workflow.
- Cover the successful purchase and declined-payment recovery.
- Use Playwright Test with TypeScript and GitHub Actions.
- Pin the VORTEX source revision used for local runs and CI.
- Current pinned VORTEX revision: `818cabe3d4e65261922a94c6ae0de0fd99c02fe3`.
- Do not connect to PostgreSQL or the public VORTEX deployment.

## Phases

### Phase 1: Map existing behavior and setup

- Inspect VORTEX's checkout workflow, fixtures, test selectors, and in-memory mode.
- Pin a VORTEX revision and write a repeatable setup script.
- Confirm Counterflow can start VORTEX locally and verify the selected storage mode.

### Phase 2: Build the first user workflow

- Create an isolated shopper through the VORTEX API for each test.
- Use reusable page objects for product search, cart, and checkout actions.
- Keep each test's user actions and expected results visible in the test body.
- Cover successful order placement and recovery after a declined card.
- Assert confirmation, order history, cart state, and absence of an order after a rejected payment.

### Phase 3: Run the same workflow in CI

- Install Node 24, Playwright, and Chromium.
- Fetch the pinned VORTEX revision and install its dependencies.
- Start VORTEX in legacy in-memory mode through Playwright's web server.
- Type-check and run the focused browser suite on pushes and pull requests.
- Save the HTML report and failure traces as workflow artifacts.

### Phase 4: Make the work easy to review

- Document setup, commands, test boundaries, and the pinned VORTEX revision.
- Link a real passing GitHub Actions run after the workflow completes.
- Add more workflows only after this slice is stable and useful.

## Reusable test design

Fixtures create a unique shopper and sign the browser into that account. Page objects hold repeated selectors and user actions. Each test still shows the sequence it exercises and asserts the outcome it expects. Helpers should make repeated steps shorter without hiding the behavior the test proves.

## First acceptance criteria

- A local command prepares the pinned VORTEX revision safely and repeatably.
- Playwright refuses to proceed unless VORTEX reports in-memory storage.
- Both order-placement cases pass against the local app.
- A declined card leaves the cart intact and creates no order; a valid retry creates exactly one order.
- GitHub Actions runs the type check and browser suite and uploads the report.

## Current progress

- Phase 1: selected the order-placement workflow and pinned VORTEX at the revision above.
- Phase 2: implemented the successful order and declined-payment recovery cases. Both passed locally in memory mode.
- Phase 3: the initial GitHub Actions run passed both cases. The follow-up changes update the workflow actions to a Node 24 runtime; that run is in progress after the push.
- Phase 4: README and project plan are in place. Add the final passing CI run link after the updated workflow completes.
