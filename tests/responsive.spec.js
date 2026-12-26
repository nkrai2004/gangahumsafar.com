import { test, expect } from '@playwright/test';

const baseURL = process.env.SITE_URL || 'https://nkrai2004.github.io/gangahumsafar.com/';

test('core sections load without JavaScript exceptions', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  const response = await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  expect(response && response.ok()).toBeTruthy();
  for (const id of ['home', 'villas', 'plan', 'location', 'contact']) {
    await expect(page.locator('#' + id)).toBeAttached();
  }
  await expect(page.locator('#leadform')).toBeAttached();
  expect(pageErrors).toEqual([]);
});

test('responsive layout has no horizontal overflow and detects device class', async ({ page }) => {
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const m = await page.evaluate(() => ({
    viewport: innerWidth, document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    classes: [...document.documentElement.classList].filter(c => c.startsWith('device-'))
  }));
  expect(m.document, JSON.stringify(m)).toBeLessThanOrEqual(m.viewport + 1);
  expect(m.body, JSON.stringify(m)).toBeLessThanOrEqual(m.viewport + 1);
  if (m.viewport <= 600) expect(m.classes).toContain('device-mobile');
  else if (m.viewport <= 1024) expect(m.classes).toContain('device-tablet');
  else expect(m.classes).toContain('device-desktop');
});

test('mobile action bar is visible and touch targets are at least 44px high', async ({ page, isMobile }) => {
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  if (isMobile) {
    await expect(page.locator('.mobilebar')).toBeVisible();
    const sizes = await page.locator('.mobilebar a, .mobilebar button').evaluateAll(els =>
      els.map(el => ({ width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height }))
    );
    expect(sizes.length).toBeGreaterThanOrEqual(2);
    for (const s of sizes) expect(s.height).toBeGreaterThanOrEqual(44);
  }
});

test('hero slider controls work', async ({ page }) => {
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  const current = page.locator('.slider-current');
  await expect(current).toHaveText('01');
  await page.locator('.slider-next').evaluate(el => el.click());
  await expect(current).toHaveText('02');
  await page.locator('.slider-prev').evaluate(el => el.click());
  await expect(current).toHaveText('01');
});

test('contact form rejects an invalid Indian mobile number', async ({ page }) => {
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  await page.locator('#name').fill('Browser Test');
  await page.locator('#phone').fill('12345');
  await page.locator('#formSubmit').click();
  await expect(page.locator('#phone')).toHaveJSProperty('validity.valid', false);
});
