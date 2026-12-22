# Release Verification Matrix

Use this matrix before sharing a build or recording the final project demo.

## Core user journeys

| Area | Verification | Expected outcome |
|---|---|---|
| Landing | Open the application root | Main page renders without a blocking error |
| Navigation | Follow each primary navigation link | Correct page opens and active state is clear |
| Challenge flow | Open a challenge and move between its sections | Content and navigation remain consistent |
| Progress | Complete an available activity and revisit it | Progress state is retained as designed |
| Invalid route | Open an unknown URL | A helpful not-found page is shown |
| Refresh | Refresh a nested route | The route loads without losing required state |

## Responsive checks
- Test a narrow mobile viewport and a desktop viewport.
- Check that navigation remains usable without horizontal overflow.
- Confirm cards, buttons, and text do not overlap.
- Verify touch targets are practical on mobile.

## Accessibility checks
- Navigate primary actions using the keyboard.
- Confirm form controls have meaningful labels.
- Check visible focus indicators.
- Use headings in a logical order.
- Provide useful alternative text for meaningful images.

## Demo readiness
- Remove temporary debug output.
- Use stable demo data and explain any known limitations.
- Confirm external links point to the intended destinations.
- Keep the demo sequence focused on the main user journey.

## Sign-off record

| Item | Status | Notes |
|---|---|---|
| Core journeys | Pending / Pass / Fail | |
| Responsive layout | Pending / Pass / Fail | |
| Keyboard access | Pending / Pass / Fail | |
| Error handling | Pending / Pass / Fail | |
| Demo content | Pending / Pass / Fail | |

Record failures and their impact before calling a release ready. Do not mark an unchecked item as passed.
