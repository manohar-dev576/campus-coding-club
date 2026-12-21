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

# Events search — Date and keyword integration

Reference date: December 19, 2026, local calendar date (Asia/Kolkata in Chromium). The fixed clock keeps results repeatable regardless of the actual date. Tests use yesterday, today and tomorrow; the two Workshop titles share a keyword, and the third card does not.

| Test | Expected | Actual | Result |
| --- | --- | --- | --- |
| Search "  WoRkShOp  " under All | HTML and JavaScript workshops | Both cards | PASS |
| Switch to Upcoming with search active | Only JavaScript Workshop (today); text preserved | One upcoming card and unchanged search | PASS |
| Switch back to All | Both matching workshops | Both cards | PASS |
| Search "PROGRAMMING" | Match description only | JavaScript Workshop | PASS |
| Search nonexistent keyword under Upcoming | No cards; "No matching events" | Correct message | PASS |
| Clear search under Upcoming | Today and tomorrow; no empty message | Two cards; message hidden | PASS |
| All-past fixture; search then clear | "No matching events" then "No upcoming events" | Correct messages | PASS |
| Existing date filter regression | All dates and labels correct; today included; all-past empty state restores | All original checks passed | PASS |
| 375px mobile layout | Search visible, Upcoming selected, one matching card, no horizontal overflow | Screenshot generated and inspected | PASS |

Local results: 6 unit tests passed, 0 failed; all 8 browser checks passed using Playwright with headless Chromium. The existing 3 unit tests and 4 browser checks are included in these totals. No new remote CI run has been claimed; verify your own run after pushing the branch.

Repeat on Windows:

```powershell
npm.cmd install
npm.cmd test
npx.cmd playwright install chromium
npm.cmd run test:browser
```

The browser test generates `events-search-375px.png` and `events-empty-state.png` using the fixed reference date. The screenshot represents test data, not a live event schedule. The updated workflow runs for the search branch and relevant pull requests and uploads both screenshots.
