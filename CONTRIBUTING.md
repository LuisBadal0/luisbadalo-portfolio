# Contributing

## Set up

Install Node.js — the version in `.nvmrc` (Node 22). Nothing else to install:
the site has no dependencies; there is no build step.

## Run

- `npm run dev` starts the server with auto-restart (`node --watch`);
  `npm start` starts it plainly.
- Open http://localhost:3000, or http://localhost:3000/luisbadalo-portfolio/
  to mirror the GitHub Pages path (the 404 page links there).
- The server's environment variables: `PORT` (default `3000`), `HOST`
  (default `0.0.0.0`), and `NODE_ENV=production` enables
  `Strict-Transport-Security`.
- The server is ready when it logs its address. If it logs `EADDRINUSE`,
  another program is using the port: set `PORT` to a free one.

## Test

`npm run check && node .github/scripts/check-csp.js` runs all checks; run it
before opening a pull request. `npm run check` runs `node --check` on
`server.js` and the client scripts (`assets/js/script.js`,
`assets/js/i18n.js`); `check-csp.js` checks that the CSP hash of
`index.html`'s inline script matches what `server.js` and the CSP `<meta>`
tag use.

## Verify

Before opening a pull request, run the change as a visitor would and write
what you ran and saw in **Checks**. For agents this is the `verify` skill in
`.claude/skills/verify/`. Of the scripts in `.claude/hooks/`, only the one
that runs when the agent stops does something here (there is nothing to
install): when the agent finishes with uncommitted changes or commits it hasn't
pushed, it runs the checks above and sends the agent back to fix failures (CI
checks what is pushed, once it has a pull request). Claude Code runs the scripts
from `.claude/settings.json` and Codex from `.codex/hooks.json`. Codex asks you
to trust the project's hooks the first time, and again after they change
(`/hooks`). On Windows both run the scripts with Git Bash, which must be
installed. `bash .claude/hooks/test-hooks.sh` tests the scripts. Reviews follow
[REVIEW.md](REVIEW.md); change it, CI or hooks in their own pull request. Tests
for a change go in the same pull request as the change.

## Branches and pull requests

- Branch from `main`: `feature/<name>`, `fix/<name>`, `chore/<name>` or
  `docs/<name>`, lowercase and hyphenated. One focused change per branch.
- Open a pull request and fill in the template: **Changes**, **Checks**
  (including the risk and how to undo the change) and **Version**. CI must
  pass. Pull requests are squash-merged and the branch is deleted.
- Every merge to `main` goes live on GitHub Pages, so `main` must always be
  ready to publish.

## Deploying

GitHub Pages serves the `main` branch root (legacy build): every push to
`main` is the deployment. There are no versions or releases;
`package.json`'s version is informational. `server.js` (and the `Dockerfile`
that uses it) is for hosting that can set response headers — the header-only
protections that GitHub Pages cannot send.

## What not to commit

Credentials, tokens, keys, `.env` files, account or device data, personal
screenshots, logs with personal data, and build output.

Keep real credentials outside the project folder. `.claude/settings.json`
denies Claude Code the obvious ways of reading secret files (its file tools
and commands like `cat`), but a script or a search can still open them, and
Codex has no such rules. On macOS, Linux and WSL2, Claude Code's sandbox can
enforce this for every command (`sandbox.filesystem.denyRead`); on native
Windows it doesn't run.

Everything in the repository is published on the site, dotfiles included:
never add private notes or drafts.
