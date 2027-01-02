# Campus Coding Club test summary

## What I tested

The December checks covered Home, FAQ and Team in Chrome and Edge at 375px and full width. They included page links, layout, FAQ search, categories, keyboard navigation and the Team cards.

## Results

The [FAQ record](TESTING-MANUAL.md) shows ten passes in Chrome and eight in Edge. Escape cleared the search on retest. Tab reached all ten controls. The [eight Team checks](TESTING-TEAM.md) passed in Chrome. Long searches stayed on screen at 375px.

On 2 January an automated Edge retest passed all 27 logic checks and these three FAQ cases after the HTML changes.

| Test | Result |
| --- | --- |
| 1 | All four questions appeared with Expand all. |
| 4 | Membership with xyz123 showed no matches and disabled Expand all. |
| 6 | Searching for club under All opened three matches when Expand all was clicked. The button changed to Collapse all. |

## Bugs

| ID | Problem | Status |
| --- | --- | --- |
| 01 | Escape left text in the search box | Could not reproduce on retest |
| 02 | Meet the Team link failed | Fixed and verified |
| 03 | Long searches went off screen | Fixed and verified |
| 04 | Home lost its styling | Fixed and verified |
| 05 | Home had no description | Fix added, Chrome retest pending |
| 06 | Tab icon returned 404 | Fix added, Console check pending |
| 07 | FAQ and Team had no descriptions | Fix added, Chrome retest pending |

## What I did not test

Screen reader announcements during filtering remain unchecked. The new Chrome Lighthouse runs are pending.

## Recommendation

Run Lighthouse again and check the Console on all three pages before release.
