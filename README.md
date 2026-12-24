# campus-coding-club

## FAQ logic tests

Open `faq-tests.html` in a web browser. No server or installation is required.
The page loads `faq-logic.js` and shows PASS or FAIL for each of twenty-seven checks,
plus the total at the bottom. The checks cover singular/plural counts,
answer-only matching, case and surrounding spaces, spaces-only search,
category mismatches, combined keyword/category filtering, no matches,
the All category, zero count, question-only matching, uppercase keyword
with a selected category, matching text with a wrong category, and
no-results messages with and without a selected category, and category validation.
The expected result is `27 / 27 passed`.
Previous 12 checks tested by Enoch on 22 December.

## Category persistence testing
- Select Activities in `faq.html` and refresh; Activities should remain selected and show 2 questions.
- In DevTools (F12) > Application > Local Storage, set `faqCategory` to `sports` and refresh; All should be selected with 4 questions and no errors.
- Type a search keyword and refresh; the category should persist, but the search should be empty.
- Open `faq-tests.html` and confirm `27 / 27 passed`.

Category persistence checked by Enoch on 23 December.
