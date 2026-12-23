// The analytics script is all or nothing: one correct copy per page, or none.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { TOKEN, beacon } from '../../tools/analytics.js';

const SAMPLE = '0123456789abcdef'.repeat(2);
const count = (file) => readFileSync(file, 'utf8').split('cloudflareinsights').length - 1;

test('without a token there is no script', () => {
  assert.equal(beacon(''), '');
});

test('with a token there is one deferred script, with the token and no page tracking by hash', () => {
  const html = beacon(SAMPLE);
  assert.equal(html.match(/<script/g).length, 1);
  assert.match(html, /^<script type="module" src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js" /);
  assert.deepEqual(JSON.parse(html.match(/data-cf-beacon='([^']+)'/)[1]), { token: SAMPLE, spa: false });
});

test('a malformed token stops the build', () => {
  for (const token of ['YOUR_TOKEN', SAMPLE + '0', SAMPLE.toUpperCase(), `${SAMPLE.slice(1)}'`]) assert.throws(() => beacon(token), /32 hexadecimal/);
});

test('both languages carry it only when configured; the 404 page never does', () => {
  for (const file of ['index.html', 'en/index.html']) {
    assert.equal(count(file), TOKEN ? 1 : 0, file);
    assert.equal(/privacypolicy/.test(readFileSync(file, 'utf8')), Boolean(TOKEN), `${file}: the notice goes with the script`);
  }
  assert.equal(count('404.html'), 0);
});

test('the site\'s own code does not know about analytics', () => {
  for (const file of readdirSync('js')) assert.equal(count(`js/${file}`), 0, file);
});
