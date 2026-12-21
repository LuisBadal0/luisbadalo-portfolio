---
name: verify
description: Run the site's checks, open it locally and use a change the way a visitor would, then report the evidence. Use before saying a change is done, before committing, and when asked to verify, test or try a change.
---

# Verify a change

Passing the checks is not enough. Run the real site, use the changed feature
as a visitor would, and report what you saw.

## 1. Fast checks

`npm run check && node .github/scripts/check-csp.js` — `node --check` on
`server.js` and the client scripts (`assets/js/script.js`, `assets/js/i18n.js`),
and the CSP hash check against `index.html`'s inline script. Run it first; fix
failures before going further.

## 2. Start the project

`npm run dev` starts the server with auto-restart (`npm start` without). Open
http://localhost:3000, or http://localhost:3000/luisbadalo-portfolio/ to mirror
the GitHub Pages path. The server is ready when it logs
`Portfolio (Grok) · serving http://<HOST>:<PORT>`. Don't rely on `GET /health`
alone: a server started from another checkout answers it too. If the log says
`EADDRINUSE`, set the `PORT` environment variable to a free port. There is
nothing to install: the site has no dependencies.

## 3. Use the change

Drive the site in a browser. The main visitor flows, as
"do this → expect that":

- Click the language toggle (`#lang-toggle`, the EN/PT button in the header) →
  all strings switch between EN and PT-PT, the button shows the current language
  and its `aria-label` names the other one, the choice persists in
  `localStorage` after a reload, and the CV download link follows the language
  (`cv/luis_badalo_cv_EN.pdf` / `cv/luis_badalo_cv_PT.pdf`).
- Click the theme toggle (`#theme-toggle`, in the header) →
  the page switches between light and dark, and the choice persists after a
  reload.
- Open the page under /luisbadalo-portfolio/ → all links and asset paths still
  resolve.
- Open a page that does not exist, e.g. /luisbadalo-portfolio/no-such-page →
  the 404 page shows and its "back to the portfolio" link works.
- Narrow the window to a mobile width → the nav collapses behind its menu
  button (`.nav__toggle`) and sections reflow without sideways scrolling.
- Keep the browser console open in both languages and both themes → no CSP
  violations or other errors.

Exercise the flows the change touches, plus one neighbouring flow it could
break.

## 4. Report

- What you ran and what each step showed (output, screenshots, logs with
  personal data removed).
- What you could not verify, and why.
- Put the same summary in the PR's **Checks** section.

## Rules

- Never skip a failing or flaky test, add sleeps, or retry until it passes.
  Find the cause; if you cannot, say so and leave the test failing.
- Do not weaken, skip or delete tests or `check-csp.js`, or change CI, hooks or
  `REVIEW.md`, to make a change pass. New tests for the change, and updates to
  tests for behaviour it changes on purpose, go in the same PR; say in
  **Checks** why each existing test changed.
- After three failed rounds of fixing, stop and ask the owner.
