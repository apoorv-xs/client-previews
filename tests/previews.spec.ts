import { expect, test, type Page } from '@playwright/test';

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

const ALL_CLIENTS = [
  { slug: 'glamour-dubai', name: 'Glamour Dubai', digits: '971568747304' },
  { slug: 'saimari-london', name: 'Saimari London', digits: '447365370935' },
  { slug: 'flawless-dubai', name: 'Flawless Diamonds Dubai', digits: '971505634850' },
  { slug: 'dona-dubai', name: 'Dona Jewellery Dubai', digits: '971569799649' },
  { slug: 'lumera-dubai', name: 'Lumera Clinic Dubai', digits: '971543115117' },
  { slug: 'meraki-jaipur', name: 'Meraki Design Studio', digits: '918114435230' },
  { slug: 'sandeep-tejwani', name: 'Sandeep Tejwani Interior Design', digits: '918769814359' },
  { slug: 'dr-jyoti-jaipur', name: 'Skin Aesthetics by Dr. Jyoti', digits: '919610106040' },
  { slug: 'sakhi-jaipur', name: 'Sakhi Jaipur', digits: '917976102070' },
  { slug: 'tatvam-vas', name: 'Tatvam Vas', digits: '918947832863' },
  { slug: 'garvi-jaipur', name: 'Garvi Interior', digits: '919461147043' },
  { slug: 'messy-door-jaipur', name: 'The Messy Door Cafe', digits: '919351057718' },
  { slug: 'oree-jaipur', name: 'Oree Coffee & Kitchen', digits: '919041275857' },
  { slug: 'harsh-jewellers-jaipur', name: 'Harsh Jewellers · 925 Silver', digits: '919057977113' },
  { slug: 'brkesiya-jaipur', name: 'Brkesiya Ethnics', digits: '919587228222' },
  { slug: 'brewvana-jaipur', name: 'Brewvana Coffee House', digits: '918690247365' },
  { slug: 'vansh-dubai', name: 'Vansh Jewellery', digits: '971507782293' },
  { slug: 'casakraft-dubai', name: 'Casa Kraft Interiors', digits: '971586023677' },
  { slug: 'ida-dubai', name: 'IDA Interior Design Associates', digits: '916366209335' },
  { slug: 'seryaana-dubai', name: 'Seryaana Interior Designing', digits: '971527204548' },
  { slug: 'manoj-shah-jaipur', name: 'Dr. Manoj Shah Dental Care', digits: '917014915508' },
  { slug: 'jps-jewellers-jaipur', name: 'JPS Jewellers', digits: '918619183650' },
  { slug: 'velvet-stay-jaipur', name: 'Hotel The Velvet Stay', digits: '918905471209' },
  { slug: 'dentique-jaipur', name: 'DENTIQUE Dental Clinic', digits: '916375830610' },
  { slug: 'sm-dental-jaipur', name: 'Sm Dental Studio', digits: '919251120477' },
  { slug: 'studio-arid-jaipur', name: 'Studio ARID', digits: '919784491190' },
  { slug: 'kshitij-design-jaipur', name: 'Kshitij Design Studio', digits: '917000943817' },
  { slug: 'bombay-boutique-jaipur', name: 'Bombay Boutique', digits: '919351473645' },
  { slug: 'atariyaa-jaipur', name: 'Atariyaa Cafe', digits: '917568475684' },
  { slug: 'cornerstone-jaipur', name: 'Cafe CornerStone', digits: '917678373659' },
  { slug: 'prodent-kowdiar-3d-smile', name: 'Prodent Advanced Dental Care', digits: '918078210173' },
  { slug: 'srijit-srinivas-spatial-arch', name: 'Srijit Srinivas Architects', digits: '919447092404' },
  { slug: 'bcanti-varkala-3d-resort', name: "B'Canti Boutique Beach Resort", digits: '919846445000' },
  { slug: 'techstas-3d-saas-hero', name: 'Techstas Global Innovations', digits: '917511105995' },
  { slug: 'southloom-3d-kasavu-showcase', name: 'Southloom · Gems of South', digits: '917012945209' },
  { slug: 'bloom-beyond-design', name: 'Bloom & Beyond Design', digits: '971507404584' },
  { slug: 'solis-dental-clinic', name: 'Solis Dental Clinic', digits: '971564431309' },
  { slug: 'casa-branca-resort', name: 'Casa Branca Resort', digits: '919762091153' },
] as const;

test.describe('Client Preview Kit v2.1', () => {
  test('renders root directory with all 38 clients and navigates', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    for (const c of ALL_CLIENTS) {
      await expect(page.getByRole('link', { name: new RegExp(c.name, 'i') })).toBeVisible();
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
    await page.getByRole('link', { name: /Meraki Design Studio/i }).click();
    await expect(page.getByText('121 Google Reviews')).toBeVisible();
    expect(errors).toEqual([]);
  });

  for (const c of ALL_CLIENTS) {
    test(`${c.slug} passes v2.1 editorial scroll, unique images, zero overlap, dynamic WA CTA, and 1280x800 split`, async ({
      page,
    }) => {
      const errors = trackErrors(page);
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(`/#/preview/${c.slug}`);
      await expect(page.getByText(c.name, { exact: false }).first()).toBeVisible();

      const metrics = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener('load', res, { once: true });
                  img.addEventListener('error', res, { once: true });
                }),
          ),
        );
        return {
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          scrollHeight: document.documentElement.scrollHeight,
          imgCount: imgs.length,
          brokenImgs: imgs.filter((i) => i.naturalWidth === 0).length,
          imgSrcs: imgs.map((i) => i.getAttribute('src')),
        };
      });

      expect(metrics.overflowX).toBe(false);
      expect(metrics.scrollHeight).toBeGreaterThan(1200);
      expect(metrics.imgCount).toBeGreaterThanOrEqual(3);
      expect(metrics.brokenImgs).toBe(0);
      // Assert unique non-duplicate photos per preview
      expect(new Set(metrics.imgSrcs).size).toBe(metrics.imgSrcs.length);

      // Assert zero hero/sticky overlap at scrollY=0
      const scrollCueBox = await page.locator('.ed-scroll-cue').boundingBox();
      const stickyBarBox = await page.locator('.ed-sticky-bar').boundingBox();
      const stickyMetaBox = await page.locator('.ed-sticky-meta').boundingBox();
      expect(scrollCueBox).not.toBeNull();
      expect(stickyBarBox).not.toBeNull();
      expect(stickyMetaBox).not.toBeNull();
      expect(stickyMetaBox!.width).toBeGreaterThan(40);
      expect(scrollCueBox!.y + scrollCueBox!.height).toBeLessThanOrEqual(stickyBarBox!.y + 2);

      const cta = page.locator('a.ed-wa-btn');
      await expect(cta).toBeVisible();
      const initialHref = await cta.getAttribute('href');
      if (c.slug === 'southloom-3d-kasavu-showcase') {
        expect(initialHref).toMatch(/^mailto:southloom@gmail\.com\?subject=/);
      } else {
        expect(initialHref).toMatch(new RegExp(`^https:\\/\\/wa\\.me\\/${c.digits}\\?text=`));
      }

      // Interactive tab updates WhatsApp URL dynamically
      const secondTab = page.locator('button.ed-tab-card').nth(1);
      await secondTab.click();
      const updatedHref = await cta.getAttribute('href');
      expect(updatedHref).not.toEqual(initialHref);

      // Desktop 1280x800 2-column split check
      await page.setViewportSize({ width: 1280, height: 800 });
      const cols = await page.evaluate(() => {
        const left = document.querySelector('.editorial-col-left')?.getBoundingClientRect();
        const right = document.querySelector('.editorial-col-right')?.getBoundingClientRect();
        return { leftX: left?.x ?? 0, rightX: right?.x ?? 0 };
      });
      expect(cols.rightX).toBeGreaterThan(cols.leftX);
      expect(errors).toEqual([]);
    });
  }

  test('renders unknown slug fallback', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/#/preview/unknown-slug');
    await expect(page.getByText('Preview Not Found')).toBeVisible();
    await expect(page.getByRole('link', { name: /Flawless Diamonds Dubai/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  const TVM_SLUGS = [
    'prodent-kowdiar-3d-smile',
    'srijit-srinivas-spatial-arch',
    'bcanti-varkala-3d-resort',
    'techstas-3d-saas-hero',
    'southloom-3d-kasavu-showcase',
  ] as const;

  for (const slug of TVM_SLUGS) {
    test(`${slug} passes 1440px desktop & 390px mobile zero-error/overflow craft gate`, async ({
      page,
    }) => {
      const errors = trackErrors(page);
      const failedRequests: string[] = [];
      page.on('requestfailed', (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));
      page.on('response', (res) => {
        if (res.status() >= 400) failedRequests.push(`${res.url()} (${res.status()})`);
      });

      for (const vp of [
        { width: 1440, height: 900 },
        { width: 1280, height: 937 },
        { width: 390, height: 844 },
      ]) {
        await page.setViewportSize(vp);
        await page.goto(`/#/preview/${slug}`, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      }

      expect(failedRequests).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});
