import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { homedir } from 'node:os';
import { join } from 'node:path';

const executablePath = join(homedir(), 'Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
const baseUrl = (process.env.BASE_URL ?? 'http://localhost:4321').replace(/\/$/, '');
const browser = await chromium.launch({ executablePath, headless: true });

try {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  const page = await context.newPage();
  for (const locale of ['en', 'ru']) {
    for (const section of ['privacy', 'cookies', 'legal']) {
      const path = `${locale === 'ru' ? '/ru' : ''}/${section}`;
      const response = await page.goto(baseUrl + path);
      assert.equal(response.status(), 200);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      assert(await page.locator('h1').isVisible());
      assert.equal(await page.locator('form, iframe').count(), 0);
      assert.equal(await page.locator('footer a').count(), 3);
      assert((await page.locator('link[rel="canonical"]').getAttribute('href')).endsWith(path));
      const other = locale === 'en' ? 'ru' : 'en';
      assert((await page.locator(`.language-switcher [hreflang="${other}"]`).getAttribute('href')).endsWith(`${other === 'ru' ? '/ru' : ''}/${section}`));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `no horizontal overflow on ${path}`);
      assert.match(await page.locator('.owner').innerText(), /@/);
      if (process.env.CONTACT_SCREENSHOT_DIR && section === 'privacy') {
        await page.screenshot({ path: join(process.env.CONTACT_SCREENSHOT_DIR, `privacy-${locale}.png`), fullPage: true });
      }
    }
  }
  await page.goto(baseUrl + '/ru');
  assert(await page.locator('.nojs-fallback .legal-links a[href$="/privacy"]').isVisible());
  assert(await page.locator('.nojs-fallback a[href="https://t.me/cflorum_portfolio_bot"]').isVisible());
  await context.close();

  const interactive = await browser.newContext({ locale: 'ru-RU' });
  const storagePage = await interactive.newPage();
  await storagePage.addInitScript(() => {
    localStorage.setItem('portfolio.locale', 'ru');
    localStorage.setItem('unrelated', 'keep');
    sessionStorage.setItem('portfolio.locale', 'ru');
  });
  await storagePage.goto(baseUrl + '/cookies');
  assert.equal(await storagePage.locator('html').getAttribute('lang'), 'en', 'legal documents must keep their explicit language');
  assert.equal(await storagePage.evaluate(() => localStorage.getItem('portfolio.locale')), null, 'legacy persistent language is removed');
  await storagePage.locator('#clearLanguagePreference').click();
  assert.equal(await storagePage.evaluate(() => sessionStorage.getItem('portfolio.locale')), null);
  assert.equal(await storagePage.evaluate(() => localStorage.getItem('unrelated')), 'keep');
  assert.match(await storagePage.locator('#storageStatus').innerText(), /cleared/);
  await interactive.close();
  console.log('Legal UI: six no-JS documents, locale links, mobile layout and storage reset passed.');
} finally {
  await browser.close();
}
