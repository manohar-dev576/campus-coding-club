# Mobile Lighthouse audit | Campus Coding Club

30 December 2026 · Site revision `5f26525` · Lighthouse 13.9.1

| Page | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: |
| [Home](index.html) | 100 | 96 | 90 |
| [FAQ](faq.html) | 100 | 96 | 90 |
| [Team](team.html) | 100 | 96 | 90 |

Scores are out of 100. I ran one mobile navigation per page in headless Chrome on a GitHub Actions runner. A local HTTP server served the unmodified files on port 8123. The [audit log and mobile-reports artifact](https://github.com/manohar-dev576/campus-coding-club/actions/runs/52726079751) contain the results for all three pages.

## What lowered the scores

- **Best Practices — browser console errors.** Chrome asked for `/favicon.ico` on each visit. The server returned 404 because the icon was missing. The pages loaded, but the browser could not display a club icon from that address. This is one shared resource failure (Bug 06).
- **SEO — missing page descriptions.** Each page has a title but lacks a short description for search engines. A search engine may choose text from the page instead. On Home that could leave out the workshops and projects (Bug 05). On FAQ and Team it could make it harder to tell where to find membership answers or club contacts (Bug 07).

These are two distinct failed checks across three pages. The [bug log](BUGS.md) separates the Home description from the two supporting pages so each can be reviewed independently.

## Coverage limits

All scored accessibility checks passed on initial load. The audit did not exercise filtered results, expanded answers or screen-reader announcements. The deployed server could also handle the icon differently. No fixes were applied.
