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
          return r.width && !e.closest('.flies, .portrait, .sr') && (r.right > innerWidth + 1 || r.left < -1);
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
  const small = await page.$$eval('.bar a, .bar button, .dock a, .dock button, .up, .social a, .social button, .card a, .btn, summary', (nodes) => nodes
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
    const out = await page.$$eval('.bar *, .dock *, h1', (nodes) => nodes.filter((n) => n.getBoundingClientRect().right > innerWidth).map((n) => n.outerHTML.slice(0, 60)));
    expect(out).toEqual([]);
  }
});

// The reader's own font size, set in the browser: rem and media queries follow it.
for (const [size, screens] of [[24, [[320, 568], [390, 844], [1280, 720]]], [32, [[320, 568], [390, 844], [1280, 720]]]]) {
  test(`with the browser text at ${size}px nothing overflows and every dialog opens`, async ({ playwright, baseURL }) => {
    const browser = await playwright.chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: [`--blink-settings=defaultFontSize=${size}`] });
    for (const [width, height] of screens) {
      for (const path of ['/', '/en/']) {
        const page = await browser.newPage({ viewport: { width, height }, baseURL });
        await page.goto(path);
        expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(`${size}px`);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} ${width}`).toBeLessThanOrEqual(width);
        for (const id of ['chat', 'tldr', 'menu']) {
          const opener = page.locator(`[data-open=${id}]:visible`).first();
          if (!(await opener.count())) continue;
          await opener.click();
          await expect(page.locator(`#${id}`)).toBeVisible(); // the assistant loads on first use
          expect(await page.locator(`#${id}`).evaluate((d) => d.scrollWidth - d.clientWidth), `${path} ${width} ${id}`).toBeLessThanOrEqual(1);
          await page.keyboard.press('Escape');
          await expect(page.locator(`#${id}`)).toBeHidden();
        }
        await page.close();
      }
    }
    await browser.close();
  });
}

test('a phone on its side keeps the face, the page and the conversation in view', async ({ page }) => {
  for (const [width, height] of [[568, 320], [667, 375], [740, 360], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const seen = await page.evaluate(() => {
      const h = (s) => document.querySelector(s).getBoundingClientRect();
      return { bars: (h('.bar').height + h('.dock').height) / innerHeight, face: h('.portrait img').top + h('.portrait img').height / 2 };
    });
    expect(seen.bars, `${width}`).toBeLessThan(0.32);
    expect(seen.face, `${width}`).toBeLessThan(height);
    await page.locator('[data-open=chat]:visible').click();
    await expect(page.locator('.sug')).toBeVisible();
    expect((await page.locator('#log').boundingBox()).height, `${width}`).toBeGreaterThan(120);
    await page.keyboard.press('Escape');
  }
});

test('on small phones the face and the way to contact fit on the first screen', async ({ page }) => {
  for (const [width, height, path] of [[360, 640, '/'], [360, 740, '/'], [390, 844, '/en/']]) {
    await page.setViewportSize({ width, height });
    await page.goto(path);
    const dock = (await page.locator('.dock').boundingBox()).y;
    const [face, action] = [await page.locator('.portrait img').boundingBox(), await page.locator('.cta .big').first().boundingBox()];
    expect(face.y + face.height, `${width}x${height}`).toBeLessThan(dock);
    expect(action.y + action.height, `${width}x${height}`).toBeLessThanOrEqual(dock);
  }
});

test('no light sits on the text of a phone on its side, and name and title take one line each on a tablet', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.goto('/');
  const over = await page.evaluate(() => {
    const text = document.querySelector('.sub').getBoundingClientRect();
    return [...document.querySelectorAll('.flies i')].filter((i) => { const r = i.getBoundingClientRect(); return r.width && r.left < text.right && r.right > text.left && r.bottom > text.top && r.top < text.bottom; }).length;
  });
  expect(over).toBe(0);
  for (const width of [701, 768, 896]) {
    await page.setViewportSize({ width, height: 900 });
    for (const part of ['.name', '.title']) {
      const lines = await page.locator(part).evaluate((h) => Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)));
      expect(lines, `${width} ${part}`).toBe(1);
    }
  }
});
