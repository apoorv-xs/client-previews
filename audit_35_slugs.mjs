import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const OUT_DIR = 'B:\\outreach\\slug_audit_2026_12_17';
const SHOT_DIR = path.join(OUT_DIR, 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const BASE_URL = process.env.AUDIT_BASE_URL || 'http://127.0.0.1:4179';

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start at ${url} within ${timeoutMs}ms`);
}

async function run() {
  const srv = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4179', '--strictPort'], {
    cwd: 'B:\\client-previews',
    shell: true,
    stdio: 'ignore',
  });

  try {
    await waitForServer(BASE_URL);
    const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  const slugs = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('a.directory-link'));
    return links.map((a) => {
      const href = a.getAttribute('href') || '';
      const slug = href.replace(/^#\/preview\//, '');
      const brand = a.querySelector('.directory-brand')?.textContent?.trim() || slug;
      const meta = a.querySelector('.directory-meta')?.textContent?.trim() || '';
      return { slug, brand, meta };
    });
  });

  console.log(`Discovered ${slugs.length} slugs from directory.`);
  const results = [];

  for (const item of slugs) {
    const { slug, brand, meta } = item;
    const entry = {
      slug,
      brand,
      meta,
      mobile: {},
      desktop: {},
    };

    for (const [key, vp] of [
      ['mobile', { width: 390, height: 844 }],
      ['desktop', { width: 1440, height: 900 }],
    ]) {
      const p = await browser.newPage({ viewport: vp });
      const consoleErrors = [];
      const failedRequests = [];
      const assetSizes = {};

      p.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
      p.on('console', (m) => {
        if (m.type() === 'error') consoleErrors.push(`console: ${m.text()}`);
      });
      p.on('requestfailed', (req) => {
        failedRequests.push(`${req.url()} (${req.failure()?.errorText})`);
      });
      p.on('response', async (res) => {
        if (res.status() >= 400) {
          failedRequests.push(`${res.url()} (${res.status()})`);
        }
        const u = res.url();
        if (u.includes('/photos/') || u.endsWith('.webp')) {
          const cl = res.headers()['content-length'];
          if (cl) assetSizes[u.split('/').pop()] = Number(cl);
        }
      });

      const t0 = Date.now();
      await p.goto(`${BASE_URL}/#/preview/${slug}`, { waitUntil: 'networkidle' });
      const loadMs = Date.now() - t0;

      const metrics = await p.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((r) => {
                  img.addEventListener('load', r, { once: true });
                  img.addEventListener('error', r, { once: true });
                }),
          ),
        );

        const h1 = document.querySelector('h1');
        const waBtn = document.querySelector('a.ed-wa-btn');
        const stickyBar = document.querySelector('.ed-sticky-bar');
        const scrollCue = document.querySelector('.ed-scroll-cue');
        const canvas = document.querySelector('canvas');
        const h1Rect = h1?.getBoundingClientRect();
        const waRect = waBtn?.getBoundingClientRect();
        const stickyRect = stickyBar?.getBoundingClientRect();
        const cueRect = scrollCue?.getBoundingClientRect();

        return {
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          scrollHeight: document.documentElement.scrollHeight,
          headline: h1?.textContent?.trim() || '',
          headlineAboveFold: h1Rect ? h1Rect.top < window.innerHeight && h1Rect.bottom > 0 : false,
          waHref: waBtn?.getAttribute('href') || '',
          waAboveFold: waRect ? waRect.top < window.innerHeight && waRect.bottom <= window.innerHeight + 2 : false,
          stickyOverlap:
            cueRect && stickyRect ? cueRect.bottom > stickyRect.top + 2 : false,
          hasCanvas: Boolean(canvas),
          imgCount: imgs.length,
          brokenImgs: imgs.filter((i) => i.naturalWidth === 0).length,
          imgSrcs: imgs.map((i) => i.getAttribute('src')),
          shellClasses: document.querySelector('.ed-shell')?.className || '',
          bodyTextLen: document.body.innerText.trim().length,
        };
      });

      const shotPath = path.join(SHOT_DIR, `${slug}_${key}.png`);
      await p.screenshot({ path: shotPath, fullPage: false });

      entry[key] = {
        loadMs,
        consoleErrors,
        failedRequests,
        assetSizes,
        screenshot: shotPath,
        ...metrics,
      };
      await p.close();
    }

    results.push(entry);
    console.log(
      `[${results.length}/${slugs.length}] ${slug} | 390:${entry.mobile.loadMs}ms ovf=${entry.mobile.overflowX} | 1440:${entry.desktop.loadMs}ms ovf=${entry.desktop.overflowX} | imgs=${entry.mobile.imgSrcs?.join(',')}`,
    );
  }

  await browser.close();
  const outJson = path.join(OUT_DIR, 'audit_metrics.json');
  fs.writeFileSync(outJson, JSON.stringify({ generatedAt: new Date().toISOString(), count: results.length, results }, null, 2));
  console.log(`Saved audit JSON -> ${outJson}`);
  } finally {
    srv.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
