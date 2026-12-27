// Draws the two images shown when the site is shared, from the real cover, so
// they cannot say something the page does not. Run after changing the cover:
// npm run og
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2', avif: 'image/avif', webp: 'image/webp', svg: 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`;
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[file.split('.').pop()] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
await new Promise((resolve) => { server.once('listening', resolve); });

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark', reducedMotion: 'reduce' });
for (const [lang, path] of [['es', '/'], ['en', '/en/']]) {
  await page.goto(`http://localhost:${server.address().port}${path}`);
  await page.addStyleTag({ content: `:root{--head:0px;--dock:0px}.bar,.dock,.fab,.up,.lights,.cta{display:none!important}
.hero .wrap{height:630px;min-height:0;padding:0 50px;max-width:none}.copy{padding:0;justify-content:center}.l2,.l1{display:none}h1{font-size:58px}h1 .sr{position:static;overflow:visible;clip-path:none;display:block;width:auto;height:auto;font-size:76px}.portrait{width:560px}` });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `og-${lang}.png` });
  console.log(`og-${lang}.png`);
}
await browser.close();
server.close();
