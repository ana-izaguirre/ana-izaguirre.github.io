// axe-core must find nothing, and focus must never hide behind a fixed bar.
import { test, expect } from './fixtures.js';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const AXE = fs.readFileSync(fileURLToPath(new URL('axe.min.js', import.meta.resolve('axe-core'))), 'utf8');
test.use({ reducedMotion: 'reduce' });

async function violations(page) {
  await page.evaluate(AXE);
  return page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] })
    .then((r) => r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`)));
}

for (const [name, width, height] of [['desktop', 1280, 900], ['tablet', 768, 1024], ['phone', 360, 740]]) {
  for (const theme of ['dark', 'light']) {
    test(`no axe violations: ${name}, ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
      for (const path of ['/', '/en/']) {
        await page.goto(path);
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
        await page.locator('#tab-ai').click();
        expect(await violations(page)).toEqual([]);
        await page.locator('.fab').click();
        await expect(page.locator('.sug')).toBeVisible();
        expect(await violations(page)).toEqual([]);
        await page.keyboard.press('Escape');
        await page.locator('[data-open=tldr]:visible').first().click();
        expect(await violations(page)).toEqual([]);
      }
    });
  }
}

test('tabbing never lands on something covered by a fixed bar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const hidden = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    const covered = await page.evaluate(() => {
      const node = document.activeElement;
      if (node === document.body || node.closest('.bar, .dock, .fab')) return null;
      const box = node.getBoundingClientRect();
      const seen = [0.1, 0.5, 0.9].some((x) => { const hit = document.elementFromPoint(box.left + box.width * x, box.top + Math.min(box.height, 200) / 2); return hit && (node.contains(hit) || hit.contains(node)); });
      return seen ? null : node.outerHTML.slice(0, 80);
    });
    if (covered) hidden.push(covered);
  }
  expect(hidden).toEqual([]);
});
