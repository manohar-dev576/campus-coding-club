# Date-based Events Filter — Test Results

Reference date: December 19, 2026 (local calendar date).

## Logic tests

Run: `npm test` or `node --test events.unit.test.cjs`.

These tests execute events.js using a simulated document and fixed Date.

| Case | Expected | Actual | Result |
| --- | --- | --- | --- |
| Yesterday, today, tomorrow; All | 3 cards; Past, Upcoming, Upcoming | 3 cards; correct labels | PASS |
| Same fixture; Upcoming | 2 cards: today and tomorrow | 2 cards: today and tomorrow | PASS |
| All-past fixture; Upcoming, then All | 0 cards and empty message; then 3 cards and hidden message | Matches expected | PASS |

Result: 3 passed, 0 failed.

## Browser checks and mobile screenshot

The browser test is provided but was not executed in the preparation environment because Chromium could not launch. Run these commands in PowerShell after copying the files into the existing homework/events-page branch:

```powershell
npm.cmd install
npx.cmd playwright install chromium
npm.cmd run test:browser
```

The test freezes the browser clock at 00:30 on December 19, 2026 in Asia/Kolkata, checks the same fixture behavior in a real browser, and creates events-empty-state.png at 375px width. It also checks that the viewport has no horizontal overflow.

Record your actual browser results here after running:
- All (3 cards): Pending
- Upcoming (2 cards, including today): Pending
- All-past empty state, 375px: Pending
- All restores 3 cards and hides empty state: Pending

Do not report these as passing until the browser test succeeds.

The **Events filter checks** GitHub Actions workflow runs on pushes to this homework branch and uploads the 375px screenshot as the `events-empty-state-375px` artifact when all browser checks pass. Check the workflow run for actual browser results.
