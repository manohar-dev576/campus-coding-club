# Campus Coding Club mobile Lighthouse results

The three Chrome screenshots from 30 December show the scores below. Each score is out of 100. The changes in 1622e24 still need a fresh Chrome audit.

| Page | Before accessibility | Before best practices | Before SEO | After accessibility | After best practices | After SEO |
| --- | ---: | ---: | ---: | --- | --- | --- |
| [Home](test-screenshots/lighthouse-home.png) | 100 | 96 | 90 | Pending | Pending | Pending |
| [FAQ](test-screenshots/lighthouse-faq.png) | 100 | 96 | 90 | Pending | Pending | Pending |
| [Team](test-screenshots/lighthouse-team.png) | 100 | 96 | 90 | Pending | Pending | Pending |

## What the warnings mean

- **05. Home** had no short description. A search result could leave out the club workshops and projects.
- **06. Tab icon** was missing. Chrome requested favicon.ico and got a 404 error. The pages opened, but the club icon was missing from the tab.
- **07. FAQ and Team** had no descriptions of their own. Search results might not make it clear which page answers questions and which lists club members.

All three pages now link to favicon.svg and have separate descriptions. Check the Console and the new reports before closing the bugs.
