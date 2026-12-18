# Site navigation verification

**Result: 26 passed, 0 failed, 0 blocked** (13 grouped checks at each viewport).

## Branch and setup

- Feature branch: `feature/site-navigation`.
- Pull request base: `homework/events-page`, at `66c71e56861812c957dd9b77e40079ff14f8d94a` (Events PR #2).
- Home PR #1 was already merged into main. The Home and Events files were copied byte-for-byte from Events PR #2's head before making the navigation changes. The Team branch had empty Team files; this feature adds a basic two-member Team page based on the earlier Team example. The reviewer should verify the example names, roles and bios.
- The test was executed against a local snapshot of this feature's files with **index.html, team.html and events.html all in one folder**, served by a temporary local Node HTTP server.
- Browser: headless Chromium 158.0.8127.0, Playwright 1.62.1, Node.js 24.24.0.
- Viewports: **375 × 812** and **1280 × 812** CSS pixels, device scale factor 1.

## Results (actual browser execution)

| Check | 375px | 1280px | Actual |
| --- | --- | --- | --- |
| Home shared navigation, current page, fit | Pass | Pass | Three correct links, Home current, no horizontal overflow. |
| Home mouse navigation | Pass | Pass | All three links reached their target. |
| Home keyboard navigation | Pass | Pass | Tab order matched labels, focus visible, Enter opened each target. |
| Team shared navigation, current page, fit | Pass | Pass | Three correct links, Team current, no horizontal overflow. |
| Team mouse navigation | Pass | Pass | All three links reached their target. |
| Team keyboard navigation | Pass | Pass | Tab order matched labels, focus visible, Enter opened each target. |
| Events shared navigation, current page, fit | Pass | Pass | Three correct links, Events current, no horizontal overflow. |
| Events mouse navigation | Pass | Pass | All three links reached their target. |
| Events keyboard navigation | Pass | Pass | Tab order matched labels, focus visible, Enter opened each target. |
| Home CTA; Team and Events Back to Home | Pass | Pass | Existing links opened the intended page. |
| Events All → Upcoming → All | Pass | Pass | Visible event count 3 → 2 → 3; past event hidden in Upcoming; aria-pressed updated. |
| Responsive Team and Events grids | Pass | Pass | Both single column on phone; two Team and three Events columns on desktop. |
| Uncaught page errors | Pass | Pass | No uncaught JavaScript page errors. |

The 375px screenshot shows the Home page, all three navigation labels, Home as the current page and the keyboard-focus outline around Meet the Team.

![375px navigation screenshot](evidence/navigation-375.png)

## Reproduce

From the repository root, with all three pages on the same branch:

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node tests/navigation-check.cjs
```

If using a separately installed Chromium, set `CHROMIUM_PATH` to its executable path before running the script. This test uses the exact same three static pages and starts its own HTTP server. It regenerates the screenshot under `evidence/`.

The tests were executed locally on Chromium only, not GitHub Actions or a physical phone. Events PR #2 remains open, so this PR is stacked on its branch; review the navigation changes separately and merge the dependency before merging navigation into main.
