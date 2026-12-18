# FAQ Search — Test Results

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

## Repeat the checks
1. Open faq.html in a browser. Open and close each of the three FAQ entries.
2. Set the viewport to 375 × 812 pixels in responsive mode. Type JavaScript: only “What can I learn?” should appear, and it should remain expandable.
3. Search JAVASCRIPT: the same result remains. Search activities: only the first FAQ appears.
4. Type xyz123: the message appears and How to Join stays visible. Clear the input: all three FAQs return.
