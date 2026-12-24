# FAQ Manual Testing — 24 December 2026

- Tester: Enoch Isreal
- Page: `faq.html`
- Browser: Chrome, responsive viewport 375 px
- Evidence: screenshots supplied during the manual testing session; report assembled with AI assistance.
- Console: no red errors were visible in the supplied FAQ Console screenshots.

| # | What I did | What I expected | What I saw | Pass/Fail | After new FAQ |
|---|---|---|---|---|---|
| 1 | Opened the FAQ page with All selected | 3 FAQs, "3 questions shown", Expand all | Three FAQs were visible with the expected count and button | Pass | 4 questions shown at 375px; Pass |
| 2 | Typed JAVASCRIPT | Only "What can I learn?", "1 question shown" | The matching question and correct singular count were visible | Pass | 1 question shown; Pass |
| 3 | Tested a spaces-only query | All 3 FAQs return | All 3 FAQs and "3 questions shown" were visible; the exact spaces are not distinguishable in a still screenshot | Pass | 4 questions shown after spaces-only search; Pass |
| 4 | Selected Membership and searched xyz123 | No matching questions for "xyz123" in Membership; Expand all disabled | Correct message and greyed-out button were visible | Pass | Correct no-results message; Pass |
| 5 | Cleared the search with Membership selected | Empty search, Membership retained, 1 question shown | Empty field, Membership selected, and one FAQ visible | Pass | 2 Membership questions restored; Pass |
| 6 | Selected All, searched club, and expanded all matching FAQs | All visible FAQs open; Collapse all button | Both matching FAQs were open, and the button read Collapse all | Pass | 3 matching FAQs expanded; Pass |
| 7 | Closed one of the expanded FAQs | Button changes to Expand all | One question was open, one closed, and the button read Expand all | Pass | One Membership FAQ closed, button changed to Expand all; Pass |
| 8 | Tested Activities category persistence on refresh | Activities remains selected; 2 questions | Activities selected with two questions shown; a still screenshot confirms the resulting state, not the refresh action itself | Pass | Activities retained after refresh; Pass |
| 9 | Tested learn and Escape | Search empties and focus stays in search box | The search field was empty and both Activities questions were visible; focus retention after Escape still needs personal confirmation | Pending | Expected Escape and focus retention; pending |
| 10 | Tested keyboard-only Tab navigation and Enter activation | Visible focus on search, Clear Search, category and toggle; Enter activates toggle | Search focus outline visible; later screenshot shows all FAQs collapsed and Expand all. Focus on the other controls and keyboard-only activation still need personal confirmation | Pending | Expected keyboard operation; pending |

## Summary

- Pass: 8
- Fail: 0 observed
- Pending personal confirmation: 2 (tests 9 and 10)
- Console: no red FAQ errors visible in the supplied screenshots.

## Screenshots

- [Test 4 — no matches](test-screenshots/test-04-no-matches.png)
- [Test 6 — expanded results](test-screenshots/test-06-expand-all.png)
- [Test 10 — visible search focus](test-screenshots/test-10-keyboard-focus.png)
- [Test 10 — collapsed state](test-screenshots/test-10-toggle-collapsed.png)

The original user screenshots were converted from WebP to PNG without changing the displayed content. The Test 10 screenshots document the observed states but do not alone prove every keyboard action.

## Final checks before submission

Confirm personally that Escape retains focus in the search box and that Tab gives all four controls a visible outline and Enter activates the toggle. Update the corresponding rows and summary only after those checks pass. Capture the focused toggle if possible and add it to the screenshot folder. Commit and push from your own GitHub account.

## Regression predictions

| Test | Prediction | Actual result | Status |
|---|---|---|---|
| Page load (All) | 4 questions shown | 4 questions shown at 375px | Pass |
| Membership | 2 questions shown | 2 questions shown | Pass |
| Activities | 2 questions shown | 2 questions shown | Pass |
| Search club with All | 3 questions shown | 3 questions shown | Pass |
| Search free with All | 1 question shown | 1 question shown | Pass |
| Search free with Activities | No matching questions | No matching questions | Pass |
| Expand all with Membership | 2 FAQs open | 2 FAQs open | Pass |

## Logic test result after adding the FAQ

27 / 27 passed in Chrome.
The logic tests use fixed sample text and numeric inputs.
Adding another FAQ does not change the logic functions.
