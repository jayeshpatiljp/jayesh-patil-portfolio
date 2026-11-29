import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const PROJECT_DIR = '/Users/jay/.gemini/antigravity/scratch/jayesh-patil-portfolio';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SCREENSHOT_DIR =
  '/Users/jay/.gemini/antigravity/brain/dbf8a21f-19af-4000-9d74-700a52fbfa01/scratch';
const AXE_SOURCE = fs.readFileSync(
  path.join(PROJECT_DIR, 'node_modules/axe-core/axe.min.js'),
  'utf8'
);

const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

const server = spawn(
  path.join(PROJECT_DIR, 'node_modules/.bin/vite'),
  ['preview', '--host', '127.0.0.1', '--port', String(PORT)],
  {
    cwd: PROJECT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
  }
);

const report = {
  viewports: [],
  axe: null,
  navigation: {},
  reducedMotion: {},
  webglFallback: {},
  linksAndAssets: {},
  performance: {},
  consoleErrors: [],
  pageErrors: [],
};

try {
  await waitForServer(BASE_URL);

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
  });

  try {
    // 1. Responsive checks at 320, 375, 768, 1024, 1440
    for (const width of [320, 375, 768, 1024, 1440]) {
      const height = width < 900 ? 812 : 900;
      const context = await browser.newContext({ viewport: { width, height } });
      const page = await context.newPage();

      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);

      const layout = await page.evaluate(() => {
        const doc = document.documentElement;
        const overflowX = doc.scrollWidth > doc.clientWidth;
        const h1Count = document.querySelectorAll('h1').length;
        const interactive = Array.from(
          document.querySelectorAll('a.btn, button.mobile-menu-btn, button.capability-btn')
        ).map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            text: (el.textContent || '').trim().slice(0, 36),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            visible: rect.width > 0 && rect.height > 0,
          };
        });
        const smallTargets = interactive.filter((i) => i.visible && i.height < 44);
        const canvasCount = document.querySelectorAll('canvas').length;
        const fallbackVisible = Boolean(document.querySelector('.fallback-visual'));
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          overflowX,
          h1Count,
          smallTargets,
          canvasCount,
          fallbackVisible,
        };
      });

      report.viewports.push({
        width,
        height,
        ...layout,
        consoleErrors,
        pageErrors,
      });

      if (width === 1440) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, 'qa-desktop-1440.png'),
          fullPage: false,
        });
      }
      if (width === 375) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, 'qa-mobile-375.png'),
          fullPage: false,
        });
      }

      await context.close();
    }

    // 2. Desktop Accessibility (axe-core), Keyboard Navigation, Performance, Assets
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      page.on('console', (msg) => {
        if (msg.type() === 'error') report.consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => report.pageErrors.push(String(err)));

      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);

      // Axe-core audit
      await page.addScriptTag({ content: AXE_SOURCE });
      const axeResults = await page.evaluate(async () => {
        // eslint-disable-next-line no-undef
        return await axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
          },
        });
      });

      report.axe = {
        passes: axeResults.passes.length,
        violations: axeResults.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 3).map((n) => n.target),
        })),
      };

      // Keyboard focus & skip link check
      await page.keyboard.press('Tab');
      const skipFocused = await page.evaluate(() => ({
        className: document.activeElement?.className || '',
        text: (document.activeElement?.textContent || '').trim(),
      }));

      // Sidebar navigation links
      const navIds = ['hero', 'impact', 'skills', 'experience', 'credentials', 'contact'];
      const navResults = [];
      for (const id of navIds) {
        await page.click(`.sidebar-rail a[href="#${id}"]`);
        await page.waitForTimeout(120);
        const exists = await page.evaluate((targetId) => {
          const el = document.getElementById(targetId);
          return Boolean(el);
        }, id);
        navResults.push({ id, exists });
      }

      // Capability selection
      await page.click('button.capability-btn:has-text("DevOps Automation")');
      const devopsSelected = await page.getAttribute(
        'button.capability-btn:has-text("DevOps Automation")',
        'aria-pressed'
      );

      // Credential plaque pause toggle
      await page.click('button:has-text("Pause Motion")');
      const plaquePausedText = await page.textContent('.plaque-controls');

      report.navigation = {
        skipFocused,
        navResults,
        devopsSelected,
        plaquePausedText: (plaquePausedText || '').trim(),
      };

      // Performance metrics
      const perf = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const paints = performance.getEntriesByType('paint');
        const fcp = paints.find((p) => p.name === 'first-contentful-paint');
        const resources = performance.getEntriesByType('resource');
        const totalTransferKB = Math.round(
          resources.reduce((sum, r) => sum + (r.transferSize || 0), 0) / 1024
        );
        return {
          domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
          fcpMs: fcp ? Math.round(fcp.startTime) : null,
          resourceCount: resources.length,
          totalTransferKB,
        };
      });
      report.performance = perf;

      // Verify links & static assets
      const contactHrefAudit = await page.evaluate(() => {
        const mailLinks = Array.from(document.querySelectorAll('a[href^="mailto:"]')).map(
          (a) => a.getAttribute('href')
        );
        const telLinks = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) =>
          a.getAttribute('href')
        );
        const resumeLinks = Array.from(
          document.querySelectorAll('a[href="/resume.pdf"]')
        ).map((a) => ({
          href: a.getAttribute('href'),
          target: a.getAttribute('target'),
          download: a.getAttribute('download'),
        }));
        return { mailLinks, telLinks, resumeLinks };
      });

      const assetChecks = {};
      for (const assetPath of [
        '/resume.pdf',
        '/og-cover.png',
        '/favicon.svg',
        '/robots.txt',
        '/sitemap.xml',
      ]) {
        const res = await fetch(`${BASE_URL}${assetPath}`);
        const buf = Buffer.from(await res.arrayBuffer());
        assetChecks[assetPath] = {
          status: res.status,
          bytes: buf.length,
          contentType: res.headers.get('content-type'),
          isPdf: assetPath.endsWith('.pdf') ? buf.subarray(0, 5).toString() === '%PDF-' : undefined,
        };
      }
      report.linksAndAssets = { contactHrefAudit, assetChecks };

      await context.close();
    }

    // 3. Mobile navigation drawer check (375px)
    {
      const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
      const page = await context.newPage();
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.click('button.mobile-menu-btn');
      const drawerVisible = await page.isVisible('#mobile-profile-drawer');
      await page.click('#mobile-profile-drawer a[href="#experience"]');
      const drawerClosedAfterNav = !(await page.isVisible('#mobile-profile-drawer'));
      report.navigation.mobileDrawer = { drawerVisible, drawerClosedAfterNav };
      await context.close();
    }

    // 4. Reduced motion mode check
    {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
      report.reducedMotion = await page.evaluate(() => ({
        canvasCount: document.querySelectorAll('canvas').length,
        fallbackText: (document.querySelector('.fallback-visual')?.textContent || '').trim(),
        plaquePausedClass: Boolean(document.querySelector('.plaque-3d-card--paused')),
      }));
      await context.close();
    }

    // 5. WebGL unavailable fallback check
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.addInitScript(() => {
        const origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
            return null;
          }
          return origGetContext.call(this, type, ...args);
        };
      });
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
      report.webglFallback = await page.evaluate(() => ({
        canvasCount: document.querySelectorAll('canvas').length,
        fallbackVisible: Boolean(document.querySelector('.fallback-visual')),
        fallbackText: (document.querySelector('.fallback-visual')?.textContent || '').trim(),
      }));
      await context.close();
    }

    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
} finally {
  server.kill('SIGTERM');
}
