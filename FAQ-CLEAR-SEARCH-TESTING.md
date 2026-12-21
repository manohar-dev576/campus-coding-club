# FAQ Clear Search verification

Tested implementation commit: `89db08ade2690470682e504fcb2696f12610f1f1`.

Browser: QtWebEngine 5.15.2 (Chromium 83), viewport 375 × 900 CSS pixels. Standard Chromium executable was unavailable. Tests exercised the actual FAQ page with DOM input and click events in the browser.

| Test | Actual outcome | Result |
| --- | --- | --- |
| Initial page | Three FAQs, three numbered steps and Back to Home link | Pass |
| Search JAVASCRIPT | Exactly one FAQ; answer expanded successfully | Pass |
| No-match search | No FAQs visible; No matching questions displayed | Pass |
| Clear Search | Field emptied, all three FAQs visible, no-match message hidden | Pass |
| Keyboard focus | Search input received focus after Clear Search | Pass |
| How to Join | All three list items remained rendered during every search state | Pass |
| Phone-width layout | 375 CSS px viewport, no horizontal overflow | Pass |

All 14 automated browser checks passed. [Screenshot](faq-clear-search-375px.png) shows the expanded matching FAQ and all numbered steps at 375 px.
