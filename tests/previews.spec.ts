import { expect, test, type Page } from '@playwright/test';

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

test.describe('Client Preview Kit (375px Mobile)', () => {
  test('renders root directory with zero overflow and navigates to preview', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await expect(page.getByText('Glamour Dubai')).toBeVisible();
    await expect(page.getByText('Saimari London')).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);

    await page.getByRole('link', { name: /Glamour Dubai/i }).click();
    await expect(page.getByText('772 verified reviews')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('renders glamour-dubai via hash route with 1-screen fit, zero overlap, and dynamic WhatsApp CTA', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.goto('/#/preview/glamour-dubai');
    await expect(page.getByText('Glamour Dubai')).toBeVisible();
    await expect(page.getByText('5.0')).toBeVisible();
    await expect(page.getByText('772 verified reviews')).toBeVisible();

    const metrics = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollHeight: document.documentElement.scrollHeight,
    }));
    expect(metrics.overflowX).toBe(false);
    expect(metrics.scrollHeight).toBeLessThanOrEqual(812);

    const cta = page.locator('a.whatsapp-cta');
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/971568747304\?text=/,
    );

    const lastCardBox = await page.locator('.hairline-row').last().boundingBox();
    const ctaBarBox = await page.locator('.sticky-cta-bar').boundingBox();
    expect(lastCardBox).not.toBeNull();
    expect(ctaBarBox).not.toBeNull();
    expect(lastCardBox!.y + lastCardBox!.height).toBeLessThanOrEqual(
      ctaBarBox!.y + 1,
    );

    await page.getByRole('radio', { name: /Bridal & High Jewellery/i }).click();
    await expect(cta).toHaveAttribute(
      'href',
      /Bridal%20%26%20High%20Jewellery/,
    );
    expect(errors).toEqual([]);
  });

  test('renders saimari-london via hash route with 1-screen fit, zero overlap, and keyboard radiogroup', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.goto('/#/preview/saimari-london');
    await expect(page.getByText('Saimari London')).toBeVisible();
    await expect(page.getByText('4.9')).toBeVisible();
    await expect(page.getByText('278 patient reviews')).toBeVisible();

    const metrics = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollHeight: document.documentElement.scrollHeight,
    }));
    expect(metrics.overflowX).toBe(false);
    expect(metrics.scrollHeight).toBeLessThanOrEqual(812);

    const cta = page.locator('a.whatsapp-cta');
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/447365370935\?text=/,
    );

    const lastCardBox = await page.locator('.hairline-row').last().boundingBox();
    const ctaBarBox = await page.locator('.sticky-cta-bar').boundingBox();
    expect(lastCardBox).not.toBeNull();
    expect(ctaBarBox).not.toBeNull();
    expect(lastCardBox!.y + lastCardBox!.height).toBeLessThanOrEqual(
      ctaBarBox!.y + 1,
    );

    const firstRadio = page.getByRole('radio', { name: /Facial Balancing/i });
    await firstRadio.focus();
    await page.keyboard.press('ArrowDown');
    await expect(cta).toHaveAttribute('href', /Polynucleotides/);
    expect(errors).toEqual([]);
  });

  test('renders desktop 1280px 2-column layout and unknown slug fallback', async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/#/preview/glamour-dubai');
    await expect(page.getByText('Glamour Dubai')).toBeVisible();

    const cols = await page.evaluate(() => {
      const left = document.querySelector('.editorial-col-left')?.getBoundingClientRect();
      const right = document.querySelector('.editorial-col-right')?.getBoundingClientRect();
      return { leftX: left?.x ?? 0, rightX: right?.x ?? 0 };
    });
    expect(cols.rightX).toBeGreaterThan(cols.leftX);

    await page.goto('/#/preview/unknown-slug');
    await expect(page.getByText('Preview Not Found')).toBeVisible();
    await expect(page.getByRole('link', { name: /Saimari London/i })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
