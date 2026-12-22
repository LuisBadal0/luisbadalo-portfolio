# Agent instructions

## Project

A personal portfolio site: one hand-written page (`index.html`, `assets/`),
with no framework and no build step. GitHub Pages serves the `main` branch
root (legacy build), so every merge to `main` goes live. `server.js` is an
optional zero-dependency Node server with security headers, also used by the
`Dockerfile`.

## Workflow

- Never commit to `main`. Branch from `main` as `feature/`, `fix/`, `chore/` or
  `docs/` plus a lowercase, hyphenated name. Keep one focused change per branch.
- Open a pull request using the template (Changes, Checks, Version). Merge only
  when the owner asks; merges are squash merges.
- There are no releases or changelog: a merge to `main` is the deployment.
  `package.json`'s version is informational.
- Never commit secrets, account data or build output.
- Everything in the repository is published on the site, including dotfiles,
  so never add private notes or drafts.
- Hooks in `.claude/settings.json` (Claude Code) and `.codex/hooks.json`
  (Codex) run the same scripts in `.claude/hooks/`: they run the checks below
  before the agent stops with uncommitted changes or commits it hasn't pushed.
  There is nothing to install and no formatter; `.editorconfig` sets the style.
  `.claude/settings.json` also denies Claude the usual ways of force-pushing.
- Keep real secrets outside the project folder. The deny rules in
  `.claude/settings.json` stop Claude's file tools and simple shell reads
  (`cat`, `head`, `tail`) of secret files, but a script or a search such as
  `grep -r` can still open them, and Codex has no such rules.

## Verification

- Before saying a change is done, use the `verify` skill
  (`.claude/skills/verify/SKILL.md`): run the checks, then open the site and
  use the change as a visitor would. Report what you ran and what it showed in
  the PR's **Checks** section, including what was not verified.
- Never say a check passed without running it in this session and showing its
  output.
- For a bug, first reproduce it (with a check that fails, or in the browser),
  then fix it and show it fixed the same way.
- Never skip a failing check, add sleeps, or retry until it passes. If you
  cannot find the cause, say so.
- A change never loosens its own checks: don't weaken, skip or delete tests or
  `check-csp.js`, or change CI, hooks or `REVIEW.md`, to make it pass. Changes to
  CI, hooks and `REVIEW.md` get their own PR. New tests for the change belong in
  the same PR, and so do updates to tests or `check-csp.js` for behaviour it
  changes on purpose; **Checks** says why each existing one changed.
- After three failed rounds of fixing the same problem, stop and ask the owner.
- Reviews follow `REVIEW.md`. Before opening a pull request that changes logic in
  code, CI, hooks or scripts, run `/code-review high` once, on the finished diff,
  plus `/security-review` when it touches `server.js`, the CSP or CI. Fix each
  finding, or say in **Checks** why it stays, then rerun the checks. Review again
  only when a fix changed the approach.
- Don't review documentation, text, version bumps or files copied unchanged from
  the project template. Say in **Checks** that the review was skipped, and why.

## Commands

| Task  | Command |
|-------|---------|
| Run   | `npm run dev` (http://localhost:3000) |
| Check | `npm run check && node .github/scripts/check-csp.js` |
| Build | None: the files are served as they are |

## Version files

None: there are no releases. `package.json`'s version is informational.

## Project rules

- Changing `index.html`'s inline script changes its CSP hash. Update the hash
  in both `server.js` and the CSP `<meta>` tag; `check-csp.js` fails otherwise.
- Keep EN and PT-PT strings in `assets/js/i18n.js` in step.
- Links and asset paths must work under `/luisbadalo-portfolio/` on Pages.
- Before saying a visual change is done, open the page and look at it in both
  languages and both themes, and say what you did not check.
