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
  (Codex) run the same scripts in `.claude/hooks/`. Before the agent stops they
  run the checks below. There is nothing to install and no formatter;
  `.editorconfig` sets the style.

## Commands

| Task  | Command |
|-------|---------|
| Run   | `npm run dev` (http://localhost:3000) |
| Check | `npm run check && node .github/scripts/check-csp.js` |
| Build | None: the files are served as they are |

## Project rules

- Changing `index.html`'s inline script changes its CSP hash. Update the hash
  in both `server.js` and the CSP `<meta>` tag; `check-csp.js` fails otherwise.
- Keep EN and PT-PT strings in `assets/js/i18n.js` in step.
- Links and asset paths must work under `/luisbadalo-portfolio/` on Pages.
- Before saying a visual change is done, open the page and look at it in both
  languages and both themes, and say what you did not check.
