# FAQ Search — Test Results

## Task 8 — Current regression checks

- Date: 21 December 2026
- Branch: `feature/faq-search` (PR #4)
- Tested source commit: `cc333ec343c54186559e905f1662bddaa9111edd`
- Environment: AI-assisted automated Playwright browser checks using headless Chromium 158.0.8127.0, viewport 375 × 812 CSS pixels.
- Setup: Retrieved the exact `faq.html`, `faq.css` and `faq.js` files from the tested commit and opened them in a local scratch working copy. These are browser-observed results, not a claim that the intern performed the checks manually.

**Result: 6/6 required Task 8 cases passed; initial load also passed.**

| Test | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|
| Answer-only match | Select All; enter `JAVASCRIPT`. Click the matching question to open and close it. | Only “What can I learn?” appears; count is “1 question shown”; answer remains expandable; no empty message. | Only the expected question appeared with “1 question shown”. Its answer opened and closed successfully; empty message was hidden. | PASS |
| Spaces-only input | With All selected, enter three spaces. | All three questions return; count is “3 questions shown”; no empty message. | All three questions returned; “3 questions shown” appeared; empty message was hidden. | PASS |
| Combined keyword and category | Search `creative`; select Activities. | Only “What can I learn?” matches both conditions; count is “1 question shown”; search text remains. | Only “What can I learn?” appeared with “1 question shown”; Activities and `creative` remained selected/entered. | PASS |
| Zero matches | Keep Activities selected; enter `xyz123`. | No FAQ cards; only “No matching questions”; count hidden. | Zero cards appeared, the empty message was shown, and the result count was hidden. | PASS |
| Clear Search | From the zero-match state, click Clear Search. | Search input becomes empty; Activities remains selected; two Activities FAQs return; “2 questions shown”; no empty message; keyboard focus returns to search. | Both Activities FAQs returned with “2 questions shown”; Activities stayed selected; input was empty and focused; empty message was hidden. | PASS |
| Escape | Select Membership; enter `xyz123`; press Escape while focused in search. | Search clears; Membership remains selected; only “Who is the club for?” returns; “1 question shown”; empty message hidden; focus remains in search. | Input cleared and was focused; Membership remained selected; only “Who is the club for?” appeared with “1 question shown”; empty message was hidden. | PASS |

Additional checks: initial load displayed all three questions with “3 questions shown”. Across every tested state the How to Join section stayed visible, its ordered list contained three steps, the Back to Home link was visible, and there was no horizontal overflow at 375px.

### Updated mobile evidence

[375px full-page screenshot](faq-task8-375.png) — search term `creative`, category Activities, and “1 question shown”, with the three joining steps and Back to Home link visible.

### Submission verification

The test report and screenshot are submitted on PR #4. Review them in the [Files changed tab](https://github.com/manohar-dev576/campus-coding-club/pull/4/files). The automated browser checks should be repeated manually if required by the reviewer.

---

## Earlier test report (18 December 2026; historical)

Date: 18 December 2026

Environment: QtWebEngine 5.15.2 (Chromium 83), 375 × 812 CSS pixel viewport. Programmatic DOM input and disclosure click checks on the actual local HTML/CSS/JS files.

**19 of 19 checks passed.**

| Check | Result |
|---|---|
| 3 FAQs initially visible | PASS |
| FAQ 1 opens | PASS |
| FAQ 1 closes | PASS |
| FAQ 2 opens | PASS |
| FAQ 2 closes | PASS |
| FAQ 3 opens | PASS |
| FAQ 3 closes | PASS |
| Answer-only match | PASS |
| How to Join stays visible while filtered | PASS |
| Filtered FAQ opens | PASS |
| Filtered FAQ closes | PASS |
| Case insensitive search | PASS |
| Question match | PASS |
| Zero results message | PASS |
| How to Join visible at zero results | PASS |
| Clear restores all FAQs | PASS |
| 375px viewport | PASS |
| No horizontal overflow | PASS |
| Filtered state fits phone width | PASS |

Screenshot: faq-375.png — searching for JavaScript (answer-only match), the matching FAQ expanded and How to Join still visible.

The original FAQ files were not present in any of the five GitHub branches checked, so three draft questions were prepared using the club’s published Home and Events content. Verify these against any original FAQ files on your computer before submission.
The current desktop Chrome/Playwright executable was unavailable here; checks used the embedded Chromium renderer instead.
Tests were completed in a local working copy before the GitHub submission.

### Earlier repeat instructions (before category filtering)
1. Open faq.html in a browser. Open and close each of the three FAQ entries.
2. Set the viewport to 375 × 812 pixels in responsive mode. Type JavaScript: only “What can I learn?” should appear, and it should remain expandable.
3. Search JAVASCRIPT: the same result remains. Search activities: only the first FAQ appears.
4. Type xyz123: the message appears and How to Join stays visible. Clear the input: all three FAQs return.

---

## Keyboard tests 9–10 — Code-level verification (28 December 2026)

Branch: `feature/faq-tests`

Verified the current four-question FAQ source:

- `faq.js` blob `63f1b5bce83143638428aceb55d0574dd6727344`
- `faq.html` blob `ac9176bf582d32cd80ec27c89e488a782010b21a`
- `faq.css` blob `468b67f0e6cf21a8904900c030584ba150ca4e4e`
- `faq-logic.js` blob `df9de5f47f8d2e827ddeb11995a3ff96a06c48cd`

Method: AI-assisted Node.js VM checks using mock DOM elements with the actual JavaScript, and inspection of the actual HTML and CSS. This is code-level verification, not interactive browser or human keyboard testing.

**12/12 code-level checks passed.**

| Check | Result |
|---|---|
| Initial display has four questions | PASS |
| Search for `learn` returns one question | PASS |
| Escape clears the search and prevents its default action | PASS |
| Clearing restores all four questions with All selected | PASS |
| Reset returns focus to the search field (mock focus) | PASS |
| A subsequent input is processed after Escape | PASS |
| Focusable elements are in the expected source order | PASS |
| CSS defines a visible focus outline | PASS |
| Expand all opens all four and updates its label | PASS |
| Collapse all closes all four and restores its label | PASS |
| Toggle handler does not move focus (mock focus) | PASS |
| Escape preserves the Membership category and restores its two results | PASS |

### Remaining manual verification

| Test | Expected result | Actual browser result |
|---|---|---|
| 9: Refresh FAQ, Tab to search, type `learn`, press Escape, then type `a` without re-focusing | Search clears and the next letter appears in the same field | Pending — browser keyboard test not observed |
| 10: Refresh, use Tab to navigate the controls, activate Expand all and then Collapse all with Enter | Visible focus outline; all questions expand and collapse; button label updates | Pending — browser keyboard test not observed |
| Keyboard focus evidence | Screenshot of the actual focused Expand all button | Pending — not captured |

The expected DOM order on this version includes the club link, Search FAQs, Clear Search, Category, Expand all, four FAQ summaries and Back to Home. Confirm the exact Test 10 procedure against the trainer's original instructions. The available browser could not access the local FAQ page, so no manual results or screenshot are claimed. No source changes were necessary based on these code checks.
