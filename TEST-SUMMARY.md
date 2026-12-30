# Campus Coding Club | Test summary

30 December 2026 · `feature/faq-tests` · Site revision `5f26525`

## Coverage and results

I reviewed the [FAQ test record](TESTING-MANUAL.md) and [Team test record](TESTING-TEAM.md), then ran [mobile Lighthouse](LIGHTHOUSE.md) on Home, FAQ and Team.

- **FAQ** — All eight recorded Edge cases passed, covering search, category filtering, clearing, expanding answers and refreshing. The keyboard retest showed that Escape cleared the query and kept focus. Tab reached all ten controls in order.
- **Layout and links** — Long queries wrapped at 375px in Chrome and Edge. Home kept its styling at both widths. The FAQ → Home → Team → Home route worked. All eight Chrome Team cases passed, including the two member cards and keyboard navigation.
- **Mobile audit** — Each page scored 100 for Accessibility, 96 for Best Practices and 90 for SEO. Two recurring checks account for the three open reports below.

## Bug status

| [ID](BUGS.md) | Finding | Status |
| --- | --- | --- |
| 01 | Escape left search text in place | Could not reproduce on retest |
| 02 | Meet the Team returned an error | Fixed and verified |
| 03 | Long queries ran off the mobile screen | Fixed and verified |
| 04 | Home opened without styling | Fixed and verified |
| 05 | Home lacks a search description | Open |
| 06 | Club icon request returns 404 | Open |
| 07 | FAQ and Team lack search descriptions | Open |

**Risks.** Search previews may omit useful details. The missing icon makes tabs harder to recognize. Screen-reader feedback during filtering remains unverified, and the original Escape failure has no confirmed cause.

**Recommendation.** Proceed with the demo, track the open findings and verify FAQ announcements with a screen reader before public release.
