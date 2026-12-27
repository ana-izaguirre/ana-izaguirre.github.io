// What a visitor can do on the page, in both languages.
import { test, expect } from './fixtures.js';

const ready = (page) => page.waitForFunction(() => document.querySelector('.links [aria-current], .dock [aria-current]'));
async function visit(page, path = '/') { await page.goto(path); await ready(page); }

test('has no errors, one h1 and no external requests', async ({ page }) => {
  const problems = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(e.message));
  const outside = new Set();
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1')) outside.add(new URL(r.url()).host); });
  for (const path of ['/', '/en/']) {
    await visit(page, path);
    await page.locator('.fab').click();
    await expect(page.locator('.sug')).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
  }
  expect(problems).toEqual([]);
  expect([...outside]).toEqual([]);
});

test('each language has its own page, and they point at each other', async ({ page }) => {
  for (const [path, lang] of [['/', 'es'], ['/en/', 'en']]) {
    await visit(page, path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText('Ana Izaguirre, Full Stack Engineer, Backend & AI');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://anaizaguirre.com${path}`);
    await expect(page.locator('link[hreflang]')).toHaveCount(3);
    await expect(page).toHaveTitle(/^Ana Izaguirre/);
    const { '@graph': [profile, site] } = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect([profile['@type'], site['@type'], profile.isPartOf['@id']]).toEqual(['ProfilePage', 'WebSite', site['@id']]);
    const person = profile.mainEntity;
    expect(person['@type']).toBe('Person');
    expect(person.sameAs).toHaveLength(2);
  }
  const text = await page.evaluate(() => document.body.innerText + [...document.querySelectorAll('[aria-label],[alt]')].map((n) => n.getAttribute('aria-label') ?? n.alt).join('\n'));
  expect(text.replace(/ES \/ EN: cambiar a español/, '')).not.toMatch(/[áéíóúñ¿¡]/);
});

test('the language link keeps the section, and old ?lang=en links still work', async ({ page }) => {
  await visit(page, '/#proj');
  await expect(page.locator('.links [aria-current]')).toHaveText('Proyectos');
  // Clicked from the page: Playwright scrolls sticky elements "into view" first.
  await page.waitForTimeout(600);
  await page.locator('[data-lang]').evaluate((link) => link.click());
  await expect(page).toHaveURL(/\/en\/#proj$/);
  await page.goto('/?lang=en');
  await expect(page).toHaveURL(/\/en\/$/);
});

test('theme and lights change, and are remembered', async ({ page }) => {
  await visit(page);
  await page.locator('.bar [data-act=theme]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#F5F2FB');
  await page.locator('.lights').click();
  await expect(page.locator('.lights')).toHaveText('Encender luces');
  await expect(page.locator('.flies')).toHaveCSS('opacity', '0');
  await page.reload();
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('.lights')).toHaveText('Encender luces');
  await page.locator('.lights').click();
  await page.locator('.bar [data-act=theme]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.flies')).toHaveCSS('opacity', '1');
});

test('without a choice of theme, the system decides', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await visit(page);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#F5F2FB');
  await page.locator('.bar [data-act=theme]').click();
  await expect(page.locator('.bar [data-act=theme]')).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light'); // the choice wins
});

for (const [path, file, done] of [['/', 'Ana-Izaguirre-CV-ES.pdf', 'CV descargado en español.'], ['/en/', 'Ana-Izaguirre-CV-EN.pdf', 'English CV downloaded.']]) {
  test(`${file}: one download per press, and says so once it has arrived`, async ({ page }) => {
    let requests = 0;
    let release;
    const held = new Promise((resolve) => { release = resolve; });
    await page.route('**/*.pdf', async (route) => { requests += 1; await held; await route.continue(); });
    await visit(page, path);
    const link = page.locator('.bar a[download]');
    const arrived = page.waitForEvent('download');
    await link.click();
    await link.click();
    await expect(page.locator('#toast')).toHaveText(/…$/); // not announced yet
    release();
    expect((await arrived).suggestedFilename()).toBe(file);
    await expect(page.locator('#toast')).toHaveText(done);
    expect(requests).toBe(1);
    await expect(page.locator('#toast')).toBeEmpty();
  });
}

test('a CV that does not arrive is not announced as downloaded', async ({ page }) => {
  await page.route('**/*.pdf', (route) => route.fulfill({ status: 503 }));
  await visit(page);
  await page.locator('.bar a[download]').click();
  await expect(page.locator('#toast')).toContainText('No se pudo descargar');
  await expect(page.locator('.bar a[download]')).not.toHaveAttribute('aria-busy');
});

test('a click with a modifier key is left to the browser', async ({ page }) => {
  await visit(page);
  const taken = await page.locator('.bar a[download]').evaluate((link) => ['metaKey', 'ctrlKey', 'shiftKey'].map((key) => {
    const event = new MouseEvent('click', { [key]: true, cancelable: true });
    let prevented;
    link.addEventListener('click', (e) => { prevented = e.defaultPrevented; e.preventDefault(); }, { once: true });
    link.dispatchEvent(event);
    return prevented;
  }));
  expect(taken).toEqual([false, false, false]);
});

test('icon-only buttons show their name on keyboard focus', async ({ page }) => {
  await visit(page);
  const theme = page.locator('.bar [data-act=theme]');
  const tip = () => theme.evaluate((b) => getComputedStyle(b, '::after').visibility);
  expect(await tip()).toBe('hidden');
  await page.keyboard.press('Tab');
  while (!(await theme.evaluate((b) => b === document.activeElement))) await page.keyboard.press('Tab');
  await expect.poll(tip).toBe('visible');
});

test('works when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }));
  await visit(page);
  await page.locator('.bar [data-act=theme]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('a job post is compared from the page, with an example to try', async ({ page }) => {
  await visit(page, '/en/');
  const form = page.locator('#match form');
  await form.locator('.btn').first().click(); // empty: the browser asks for the text
  await expect(page.locator('#chat')).toBeHidden();
  await form.locator('textarea').fill('React and Kafka, 3 years of experience');
  await form.locator('.btn').first().click();
  await expect(page.locator('.msg').last()).toContainText('React: AutoFi, Laureate');
  await expect(page.locator('.msg').last()).toContainText('I have more than 8');
  await expect(page.locator('#log')).toBeFocused();
  await page.keyboard.press('Escape');
  await page.locator('[data-act=example]').click();
  await expect(page.locator('.msg').last()).toContainText('PostgreSQL: Allergan');
  await expect(page.locator('.me')).toHaveCount(1); // each comparison starts clean
});

test('the cover says she is available and has a work permit, and the header repeats no name', async ({ page }) => {
  await visit(page);
  await expect(page.locator('.avail li')).toHaveText(['Disponible ya', 'Permiso de trabajo', 'Presencial en Zaragoza, híbrido o remoto']);
  await expect(page.locator('.brand')).toBeHidden();
  await page.evaluate(() => { location.hash = 'about'; });
  await expect(page.locator('.brand')).toBeVisible();
});

test('a link to a job opens it, on arrival and later', async ({ page }) => {
  await visit(page, '/#intel');
  await expect(page.locator('#intel')).toHaveAttribute('open', '');
  await page.evaluate(() => { location.hash = 'autofi'; });
  await expect(page.locator('#autofi')).toHaveAttribute('open', '');
});

test('back to top appears away from the cover and returns to it', async ({ page }) => {
  await visit(page, '/#about');
  await page.locator('.up').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator('.up')).toBeHidden();
});

test('copies the email and says so', async ({ page }) => {
  await visit(page);
  const button = page.locator('#contact [data-act=copy]');
  await button.click();
  await expect(page.locator('#toast')).toHaveText('¡Email copiado!');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('ana.izaguirrematamoros@gmail.com');
});

for (const [how, expected] of [['true', '¡Email copiado!'], ['false', 'No se pudo copiar'], ['throw', 'No se pudo copiar']]) {
  test(`without the async clipboard, execCommand ${how} shows ${expected}`, async ({ page }) => {
    await page.addInitScript((mode) => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined });
      document.execCommand = () => { if (mode === 'throw') throw new Error('no'); return mode === 'true'; };
    }, how);
    await visit(page);
    const button = page.locator('#contact [data-act=copy]');
    await button.click();
    await expect(page.locator('#toast')).toContainText(expected);
    await expect(button).toBeFocused();
  });
}

test('the tab title greets while the page is in the background', async ({ page }) => {
  await visit(page);
  const hide = (hidden) => page.evaluate((h) => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
  await hide(true);
  await expect(page).toHaveTitle('👋 ¿Hablamos de tu vacante?');
  await hide(false);
  await expect(page).toHaveTitle(/^Ana Izaguirre/);
});

test('the 30-second summary opens, downloads the CV and closes', async ({ page }) => {
  await visit(page);
  const opener = page.locator('.cta [data-open=tldr]');
  await opener.click();
  await expect(page.locator('#tldr')).toContainText('Datadog');
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#tldr a[download]').click()]);
  expect(download.suggestedFilename()).toBe('Ana-Izaguirre-CV-ES.pdf');
  await page.keyboard.press('Escape');
  await expect(page.locator('#tldr')).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.click();
  await page.locator('#tldr dl').click();
  await expect(page.locator('#tldr')).toBeVisible();
  for (const [x, y] of [[5, 450], [1270, 450], [640, 5], [640, 890]]) { // each side of it
    await page.mouse.click(x, y);
    await expect(page.locator('#tldr')).toBeHidden();
    await opener.click();
  }
});

test.describe('on a touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test('opening the assistant does not bring up the keyboard', async ({ page }) => {
    await visit(page);
    await page.locator('.dock [data-open=chat]').click();
    await expect(page.locator('#log')).toBeFocused();
  });
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('the theme changes from the header, and Android cannot darken the light one', async ({ page }) => {
    const client = await page.context().newCDPSession(page);
    await client.send('Emulation.setAutoDarkModeOverride', { enabled: true });
    await visit(page);
    await page.locator('.bar [data-act=theme]').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', /only/);
    // The computed colour is right even when the browser repaints it, so look at a pixel.
    await expect.poll(async () => {
      const png = (await page.screenshot({ clip: { x: 4, y: 70, width: 1, height: 1 } })).toString('base64');
      return page.evaluate(async (data) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement('canvas').getContext('2d');
        canvas.drawImage(image, 0, 0);
        return canvas.getImageData(0, 0, 1, 1).data[0];
      }, png);
    }).toBeGreaterThan(200);
  });

  test('back to top is there on a phone too', async ({ page }) => {
    await visit(page);
    await expect(page.locator('.up')).toBeHidden();
    await page.locator('.dock a[href="#contact"]').click();
    await page.locator('.up').click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });

  test('the bottom bar goes to each section and back to the top', async ({ page }) => {
    await visit(page);
    for (const id of ['contact', 'proj', 'exp', 'top']) {
      await page.locator(`.dock a[href="#${id}"]`).click();
      await expect(page.locator('.dock [aria-current]')).toHaveAttribute('href', `#${id}`);
    }
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });

  test('the menu traps focus, navigates and turns the lights off', async ({ page }) => {
    await visit(page);
    await page.locator('[data-open=menu]').click();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest('#menu'))).toBe(true);
    }
    await page.locator('#menu a[href="#about"]').click();
    await expect(page.locator('#menu')).toBeHidden();
    await expect(page.locator('#h-about')).toBeInViewport();
    await page.locator('[data-open=menu]').click();
    await page.locator('#menu [data-act=lights]').click();
    await expect(page.locator('.flies')).toHaveCSS('opacity', '0');
  });

  test('the assistant is modal and closes when it sends you to a section', async ({ page }) => {
    await visit(page);
    await page.locator('.dock [data-open=chat]').click();
    await page.locator('.sug button').nth(1).click();
    expect(await page.evaluate(() => document.querySelector('#chat').matches(':modal'))).toBe(true);
    await page.locator('.acts a').click();
    await expect(page.locator('#chat')).toBeHidden();
    await expect(page.locator('#h-exp')).toBeInViewport();
  });
});

test.describe('without JavaScript', () => {
  test('all the content is there', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:8000/');
    await expect(page.locator('.rows')).toBeVisible();
    await page.locator('#intel summary').click();
    await expect(page.locator('#intel .open')).toBeVisible();
    await context.close();
  });
});

test('on paper: name, addresses and the whole journey, without controls', async ({ page }) => {
  await visit(page);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('main > .on-paper')).toContainText('ana.izaguirrematamoros@gmail.com');
  for (const hidden of ['.bar', '.fab', '.flies', '.lights', '#chat']) await expect(page.locator(hidden)).toBeHidden();
  await expect(page.locator('.rows')).toBeVisible();
  await expect(page.locator('#intel .open')).toBeVisible();
  await page.emulateMedia({ media: 'screen' });
  await page.locator('.cta [data-open=tldr]').click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#tldr .on-paper')).toContainText('linkedin.com/in/ana-izaguirre');
  await expect(page.locator('main')).toBeHidden();
});
