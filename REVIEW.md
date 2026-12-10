# Review guide

What a reviewer (person or agent) checks in every pull request. Reviews use the
copy of this file on `main`; a pull request that edits it does not change how
that same pull request is reviewed.

## Focus

- Correctness: does the change do what the PR says, including edge cases and
  error paths?
- Evidence: does **Checks** show the change was run, not only that unit tests
  pass? Say so when it was not.
- Tests: are new behaviours covered, preferably by a test that uses the feature
  as a user would? Were any tests weakened, skipped or deleted, and is the
  reason stated?
- Secrets and privacy: no credentials, account data, device identifiers or
  personal data in code, fixtures, logs or screenshots.
- Scope: one focused change, ready to go live: every merge to `main` is
  published.

## Project rules

- Nothing private: every file in the repository is published on the site,
  dotfiles included.
- A change to `index.html`'s inline script updates its CSP hash in both
  `server.js` and the CSP `<meta>` tag.
- EN and PT-PT strings in `assets/js/i18n.js` stay in step.
- Links and asset paths work under `/luisbadalo-portfolio/` on GitHub Pages.
- Security headers in `server.js` and the CSP are not loosened without a stated
  reason.

## Findings

Tag each finding:

- **Important**: must be fixed before merging.
- **Nit**: optional improvement.
- **Pre-existing**: a problem the change did not introduce.

## Review rounds

If a pull request reaches a third round of review on the same problems, stop
listing findings and recommend rethinking the approach instead.

## Keep it short

When a review misses a bug that later breaks something, add a rule above. Remove
rules that no longer catch anything.
