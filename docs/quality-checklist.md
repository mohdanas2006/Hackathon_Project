# ABTalks Quality Checklist

Use this checklist when reviewing a UI change or preparing a deployment.

## Route smoke test

- [ ] Open `/` and confirm the landing page renders.
- [ ] Open `/dashboard` and confirm the student dashboard renders.
- [ ] Open `/day/12` and confirm the daily challenge details render.
- [ ] Use in-app navigation to move between the landing page, dashboard, and challenge page.
- [ ] Confirm the Vite production build completes with `npm run build`.

## Responsive review

The project was designed around a 390px mobile viewport while remaining responsive on desktop.

- [ ] Check layout at approximately 320px, 390px, 768px, and desktop width.
- [ ] Confirm cards and navigation do not cause horizontal page overflow.
- [ ] Check that headings wrap without overlapping adjacent controls.
- [ ] Confirm challenge checklists and proof sections remain readable on small screens.
- [ ] Check touch targets and spacing on mobile-sized viewports.

## Interaction and content review

- [ ] Test the dashboard's active-streak, first-day, missed-day, and empty-profile preview states.
- [ ] Confirm the challenge task, tips, checklist, and proof-submission sections remain visible.
- [ ] Make it clear in UI copy that student progress is sample/mock data in this prototype.
- [ ] Avoid describing an action as saved or submitted to a server unless persistence has actually been implemented.

## Accessibility review

- [ ] Use semantic headings in page order.
- [ ] Ensure buttons and links have clear accessible names.
- [ ] Preserve visible keyboard focus.
- [ ] Provide labels for form-like controls.
- [ ] Maintain sufficient text/background contrast.
- [ ] Do not use colour alone to communicate challenge status.

## Before publishing

- [ ] Run `npm ci`.
- [ ] Run `npm run build`.
- [ ] Re-test the three documented routes in the deployed preview.
- [ ] Update the README when a route or major interaction changes.
