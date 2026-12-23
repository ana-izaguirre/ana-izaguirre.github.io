// Nothing overflows, at any width, with everything open; touch targets are big enough.
import { test, expect } from './fixtures.js';

test.use({ reducedMotion: 'reduce' });

for (const width of [320, 360, 390, 430, 700, 768, 1024, 1100, 1440]) {
  test(`fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/en/', '/404.html']) {
      await page.goto(path);
      const wide = await page.evaluate(() => {
        document.querySelectorAll('details').forEach((d) => { d.open = true; });
        const out = [...document.querySelectorAll('main *, .bar *, .dock *')].filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width && !e.closest('.flies, .portrait, .signs, .sr') && (r.right > innerWidth + 1 || r.left < -1);
        });
        return [document.documentElement.scrollWidth - innerWidth, out.map((e) => e.outerHTML.slice(0, 60))];
      });
      expect(wide).toEqual([0, []]);
    }
  });
}

test('main controls on a phone are at least 44px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const small = await page.$$eval('.bar a, .bar button, .dock a, .fab, .lights, .btn, .tabs button, summary', (nodes) => nodes
    .map((n) => [n.textContent.trim().slice(0, 20), n.getBoundingClientRect()]).filter(([, r]) => r.width && (r.height < 43.5 || r.width < 43.5)).map(([t, r]) => `${t} ${r.width}x${r.height}`));
  expect(small).toEqual([]);
});

test('the cover does not move while it loads', async ({ page }) => {
  await page.addInitScript(() => { window.shift = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.shift += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await page.goto('/');
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => window.shift)).toBeLessThan(0.001);
});

test('fits on the smallest phone even before the web fonts arrive', async ({ page }) => {
  await page.route('**/*.woff2', (route) => route.abort());
  for (const [width, path] of [[320, '/'], [320, '/en/'], [360, '/'], [360, '/en/']]) {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(path);
    const out = await page.$$eval('.bar *, .dock *, .tabs button, h1 span', (nodes) => nodes.filter((n) => n.getBoundingClientRect().right > innerWidth).map((n) => n.outerHTML.slice(0, 60)));
    expect(out).toEqual([]);
  }
});
