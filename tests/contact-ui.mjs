import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { homedir } from 'node:os';
import { join } from 'node:path';

const executablePath = join(homedir(), 'Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
const browser = await chromium.launch({ executablePath, headless: true });
const baseUrl = (process.env.BASE_URL ?? 'http://localhost:4321').replace(/\/$/, '');
const origin = new URL(baseUrl).origin;

try {
  for (const { width, locale } of [{ width: 1200, locale: 'ru' }, { width: 375, locale: 'en' }]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, locale });
    const externalRequests = [];
    const posts = [];
    page.on('request', request => {
      if (request.method() === 'POST') posts.push(request.url());
    });
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.startsWith('http') && new URL(url).origin !== origin) {
        externalRequests.push(url);
        return route.abort();
      }
      return route.continue();
    });
    await page.goto(locale === 'ru' ? baseUrl + '/ru' : baseUrl + '/');
    const trigger = page.locator('.contact-trigger');
    await trigger.click();
    const dialog = page.locator('#contactDialog');
    assert.equal(await dialog.evaluate(element => element.open), true);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'contactTelegram');
    const bounds = await dialog.boundingBox();
    assert(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width, `dialog fits ${width}px screen`);
    assert.equal(await dialog.locator('form, input, textarea, iframe, #contactTurnstile').count(), 0);
    const telegram = page.locator('#contactTelegram');
    assert.equal(await telegram.getAttribute('href'), 'https://t.me/cflorum_portfolio_bot');
    assert.equal(await telegram.getAttribute('target'), '_blank');
    assert.match(await telegram.getAttribute('rel'), /noreferrer/);
    assert(await dialog.locator('#contactDisclosure').isVisible());
    assert.equal(await dialog.locator('a[href$="/privacy"]').count(), 1);
    assert.equal(await dialog.locator('a[href^="mailto:"]').count(), 1);
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await page.locator('#contactClose').focus();
    await page.keyboard.press('ArrowRight');
    await page.mouse.move(width / 2, 400);
    await page.mouse.wheel(120, 0);
    await page.waitForTimeout(250);
    assert.equal(await page.evaluate(() => window.scrollY), scrollBefore);
    assert.deepEqual(externalRequests, [], 'opening contact details must not contact Telegram, Cloudflare or another third party');
    assert.deepEqual(posts, [], 'contact details must not submit an enquiry');
    if (process.env.CONTACT_SCREENSHOT_DIR) {
      await page.screenshot({ path: join(process.env.CONTACT_SCREENSHOT_DIR, `contact-${width}.png`) });
    }
    await page.locator('#contactClose').click();
    assert.equal(await dialog.evaluate(element => element.open), false);
    assert.equal(await trigger.evaluate(element => element === document.activeElement), true);
    await page.close();
  }
  console.log('Contact UI: Telegram links, privacy disclosure and absence of third-party requests passed on desktop and mobile.');
} finally {
  await browser.close();
}
