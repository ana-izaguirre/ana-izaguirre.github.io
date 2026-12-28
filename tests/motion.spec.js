// What opens also closes smoothly, and nothing moves for whoever asks for less motion.
import { test, expect } from './fixtures.js';

/** Clicks, then collects a style of the element until it settles. */
const during = (page, click, target, property) => page.evaluate(([c, t, p]) => new Promise((done) => {
  const node = document.querySelector(t);
  const seen = [];
  document.querySelector(c).click();
  const end = performance.now() + 500;
  (function frame() {
    seen.push(getComputedStyle(node)[p]);
    if (performance.now() < end) requestAnimationFrame(frame); else done([...new Set(seen)]);
  })();
}), [click, target, property]);

const CASES = [
  ['the menu', '[data-open=menu]', '#menu [data-close]', '#menu', 'translate'],
  ['the summary', '.cta [data-open=tldr]', '#tldr [data-close]', '#tldr', 'opacity'],
  ['a job', '#allergan summary', '#allergan summary', '#allergan', 'height'],
];

test.use({ viewport: { width: 390, height: 844 } });

for (const [name, open, close, target, property] of CASES) {
  test(`${name} opens and closes through steps in between`, async ({ page }) => {
    await page.goto('/');
    expect((await during(page, open, target, property)).length).toBeGreaterThan(2);
    expect((await during(page, close, target, property)).length).toBeGreaterThan(2);
  });
}

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('everything opens at once, and the theme changes', async ({ page }) => {
    await page.goto('/');
    for (const [, open, close, target, property] of CASES) {
      expect((await during(page, open, target, property)).length).toBeLessThanOrEqual(2);
      await during(page, close, target, property);
    }
    await page.locator('.bar [data-act=theme]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});

test('everything on the cover is still within five seconds, so it needs no pause button', async ({ page }) => {
  await page.goto('/');
  const ends = await page.evaluate(() => document.getAnimations().filter((a) => a.effect.target.closest('.hero')).map((a) => a.effect.getComputedTiming().endTime));
  expect(ends.length).toBeGreaterThan(3); // the name and the fireflies
  for (const end of ends) expect(end).toBeLessThanOrEqual(5000);
});
