// Prints tools/cv/{es,en}.html to the two downloadable PDFs, one A4 page each.
// Run: npm run cv
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const PORT = 8055;
const server = spawn('python3', ['-m', 'http.server', String(PORT)], { stdio: 'ignore' });
try {
  await new Promise((r) => setTimeout(r, 800));
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  for (const lang of ['es', 'en']) {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${PORT}/tools/cv/${lang}.html`);
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ path: `Ana-Izaguirre-CV-${lang.toUpperCase()}.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true });
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== 1) throw new Error(`The ${lang} CV takes ${pages} pages; it must fit on one.`);
  }
  await browser.close();
} finally { server.kill(); }
