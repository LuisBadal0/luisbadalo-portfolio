// Checks that the CSP hash in server.js and in index.html's meta tag matches
// index.html's inline script, so a script edit can't ship with a stale hash.
// Usage, from the repository root: node .github/scripts/check-csp.js
const fs = require('fs');
const crypto = require('crypto');

const html = fs.readFileSync('index.html', 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.error('inline script not found'); process.exit(1); }
const hash = crypto.createHash('sha256').update(m[1]).digest('base64');
const server = fs.readFileSync('server.js', 'utf8');
const expected = 'sha256-' + hash;
const meta = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
const hashes = s => [...s.matchAll(/'sha256-[^']+'/g)].map(m => m[0].slice(1, -1));
if (!meta || hashes(server).length !== 1 || hashes(server)[0] !== expected
    || hashes(meta[1]).length !== 1 || hashes(meta[1])[0] !== expected) {
  console.error('CSP hash mismatch. Expected:', expected);
  process.exit(1);
}
console.log('CSP hash ok:', hash);
