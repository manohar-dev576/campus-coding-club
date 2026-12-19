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

The browser checks passed on Chromium in GitHub Actions. To repeat them locally, run these commands in PowerShell:

```powershell
npm.cmd install
npx.cmd playwright install chromium
npm.cmd run test:browser
```

The test freezes the browser clock at 00:30 on December 19, 2026 in Asia/Kolkata, checks the same fixture behavior in a real browser, and creates events-empty-state.png at 375px width. It also checks that the viewport has no horizontal overflow.

| Case | Expected | Actual | Result |
| --- | --- | --- | --- |
| Mixed fixture; All | 3 cards and correct labels | 3 cards; Past, Upcoming, Upcoming | PASS |
| Mixed fixture; Upcoming | 2 cards, including today | 2 cards (today and tomorrow) | PASS |
| All-past fixture; Upcoming | 0 cards; "No upcoming events"; no horizontal overflow at 375px | Matches expected; screenshot generated | PASS |
| Switch back to All | 3 cards; empty message hidden | Matches expected | PASS |

Verified on the implementation commit `e03ece4`: 3 logic tests passed and all four browser checks passed.

- [Successful GitHub Actions run](https://github.com/manohar-dev576/campus-coding-club/actions/runs/50452180389)
- Screenshot: `events-empty-state.png` (375 × 812 pixels), available in the `events-empty-state-375px` artifact of the successful run.

The **Events filter checks** GitHub Actions workflow runs on pushes to this homework branch and uploads the 375px screenshot as the `events-empty-state-375px` artifact when all browser checks pass. Check the workflow run for actual browser results.
