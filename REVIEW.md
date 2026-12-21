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
  as a user would? Were any existing tests changed, weakened, skipped or
  deleted, and does **Checks** say why?
- Secrets and privacy: no credentials, account data, device identifiers or
  personal data in code, fixtures, logs or screenshots.
- Scope: one focused change, ready to go live: every merge to `main` is
  published.

## What failure looks like here

Most serious first. Flag these as **Important**:

- Something private is published: the site serves every file in the repository,
  dotfiles included.
- `index.html`'s inline script changes but its CSP hash doesn't, in `server.js`
  or in the CSP `<meta>` tag, so browsers block the script.
- A link or asset path doesn't work under `/luisbadalo-portfolio/` on GitHub
  Pages.
- EN and PT-PT strings in `assets/js/i18n.js` are out of step.
- Security headers in `server.js` or the CSP are loosened without a stated
  reason.

## How to report

- Give each finding a file and line and the concrete case that fails: the
  input, state or steps, and what goes wrong. A guess from a name is not a
  finding.
- Tag each finding:
  - **Important**: must be fixed before merging.
  - **Nit**: optional improvement. At most three per review.
  - **Pre-existing**: a problem the change did not introduce. List these
    separately; they are not the author's.
- Start the summary with the number of **Important** findings. When there is
  nothing to fix, say so in one line.
- Don't repeat a finding that was already answered on the pull request.

## Skip

- `package.json`'s version: it is informational.
- Formatting that `.editorconfig` already decides.

## Review rounds

If a pull request reaches a third round of review on the same problems, stop
listing findings and recommend rethinking the approach instead.

## Keep it short

When a review misses a bug that later breaks something, add a rule above. Remove
rules that no longer catch anything.
