// The page with analytics on, whatever the committed token is: the script is
// added as the generator would, and Cloudflare is replaced by a stand-in.
import { test, expect } from './fixtures.js';
import { beacon } from '../tools/analytics.js';

const SAMPLE = '0123456789abcdef'.repeat(2);
const OFFER = 'Confidential offer: Node.js, AWS and Kafka in Zaragoza';

/** Serves the page with the script, answering for Cloudflare with `reply`. */
async function withAnalytics(page, reply) {
  const calls = [];
  await page.route(/^http:\/\/127\.0\.0\.1:\d+\/(en\/)?$/, async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace(/<script[^>]*cloudflareinsights[^>]*><\/script>\n/, '').replace('</body>', beacon(SAMPLE) + '</body>');
    await route.fulfill({ response, body: html });
  });
  await page.route(/cloudflareinsights\.com/, (route) => { calls.push(route.request().url()); return reply(route); });
  return calls;
}

for (const path of ['/', '/en/']) {
  test(`loads once and leaves job posts alone: ${path}`, async ({ page }) => {
    const calls = await withAnalytics(page, (route) => route.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: 'window.beaconRuns = (window.beaconRuns ?? 0) + 1;' }));
    const sent = [];
    const errors = [];
    page.on('request', (r) => sent.push(r.url() + (r.postData() ?? '')));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path);
    await expect.poll(() => page.evaluate(() => window.beaconRuns)).toBe(1);
    await page.locator('.fab').click();
    await page.locator('.sug button').first().click();
    await page.locator('#q').fill(OFFER);
    await page.keyboard.press('Enter');
    await expect(page.locator('.msg:not(.me)').last()).toContainText('Kafka');
    expect(calls).toEqual(['https://static.cloudflareinsights.com/beacon.min.js']);
    expect(sent.filter((x) => /confidential|kafka/i.test(decodeURIComponent(x)))).toEqual([]);
    expect(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length])).toEqual(['', 0, 0]);
    expect(errors).toEqual([]);
  });

  test(`works the same when Cloudflare is blocked: ${path}`, async ({ page }) => {
    const calls = await withAnalytics(page, (route) => route.abort());
    const broken = [];
    page.on('pageerror', (e) => broken.push(e.message));
    await page.goto(path);
    await expect.poll(() => calls.length).toBe(1);
    await page.locator('.bar [data-act=theme]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('.fab').click();
    await page.locator('#q').fill('RabbitMQ');
    await page.keyboard.press('Enter');
    await expect(page.locator('.msg:not(.me)').last()).toContainText('AutoFi');
    expect(broken).toEqual([]);
  });
}

test('a slow Cloudflare does not hold the page back', async ({ page }) => {
  let release;
  const waiting = new Promise((resolve) => { release = resolve; });
  await withAnalytics(page, async (route) => { await waiting; await route.abort(); });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('.bar [data-act=theme]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  release();
});
