const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const AUDIT_DIR = path.join(__dirname, '..', 'reference-audit', 'enhancv');
const DIRS = [
  path.join(AUDIT_DIR, 'public-pages'),
  path.join(AUDIT_DIR, 'templates'),
  path.join(AUDIT_DIR, 'pricing'),
  path.join(AUDIT_DIR, 'mobile'),
  path.join(AUDIT_DIR, 'component-states'),
];

DIRS.forEach((d) => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

const TARGET_PAGES = [
  { id: 'homepage_desktop', url: 'https://enhancv.com/', folder: 'public-pages', fullPage: false },
  { id: 'homepage_scroll1', url: 'https://enhancv.com/', folder: 'public-pages', scroll: 1200 },
  { id: 'homepage_scroll2', url: 'https://enhancv.com/', folder: 'public-pages', scroll: 2600 },
  { id: 'homepage_mobile', url: 'https://enhancv.com/', folder: 'mobile', mobile: true },
  { id: 'templates_gallery', url: 'https://enhancv.com/resume-templates/', folder: 'templates', fullPage: false },
  { id: 'templates_scroll', url: 'https://enhancv.com/resume-templates/', folder: 'templates', scroll: 1000 },
  { id: 'templates_mobile', url: 'https://enhancv.com/resume-templates/', folder: 'mobile', mobile: true },
  { id: 'resume_checker', url: 'https://enhancv.com/resume-checker/', folder: 'public-pages', fullPage: false },
  { id: 'resume_builder_landing', url: 'https://enhancv.com/resume-builder/', folder: 'public-pages', fullPage: false },
  { id: 'cover_letter_templates', url: 'https://enhancv.com/cover-letter-templates/', folder: 'templates', fullPage: false },
  { id: 'pricing_page', url: 'https://enhancv.com/pricing/', folder: 'pricing', fullPage: false },
  { id: 'pricing_mobile', url: 'https://enhancv.com/pricing/', folder: 'mobile', mobile: true },
];

(async () => {
  console.log('[Audit] Starting Enhancv reference screenshot capture...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const manifest = [];

  for (const target of TARGET_PAGES) {
    const isMobile = target.mobile || false;
    const viewport = isMobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 };

    console.log(`[Audit] Navigating to ${target.id} (${target.url}) [${viewport.width}x${viewport.height}]...`);
    const context = await browser.newContext({
      viewport,
      userAgent: isMobile
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1'
        : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();

    try {
      await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 35000 });
      await page.waitForTimeout(2000); // Allow fonts, animations & images to settle

      // Dismiss cookie banner if present
      try {
        const acceptCookie = await page.$('button:has-text("Accept"), button:has-text("Allow"), #onetrust-accept-btn-handler');
        if (acceptCookie) {
          await acceptCookie.click();
          await page.waitForTimeout(500);
        }
      } catch (e) {
        // Cookie banner non-fatal
      }

      if (target.scroll) {
        await page.evaluate((y) => window.scrollTo(0, y), target.scroll);
        await page.waitForTimeout(1000);
      }

      const filename = `${target.id}.png`;
      const filePath = path.join(AUDIT_DIR, target.folder, filename);
      await page.screenshot({ path: filePath, fullPage: target.fullPage || false });

      manifest.push({
        filename: `${target.folder}/${filename}`,
        url: target.url,
        viewport: `${viewport.width}x${viewport.height}`,
        ui_state: target.scroll ? `Scrolled y=${target.scroll}` : (isMobile ? 'Mobile Initial Viewport' : 'Initial Viewport'),
        date_captured: new Date().toISOString(),
        title: await page.title(),
        status: 'SUCCESS',
      });
      console.log(`[Audit] Successfully saved ${filename}`);
    } catch (err) {
      console.error(`[Audit] Error capturing ${target.id}:`, err.message);
      manifest.push({
        filename: `${target.folder}/${target.id}.png`,
        url: target.url,
        viewport: `${viewport.width}x${viewport.height}`,
        ui_state: 'Failed',
        date_captured: new Date().toISOString(),
        error: err.message,
        status: 'FAILED',
      });
    } finally {
      await context.close();
    }
  }

  // Also capture component states: Mega Menu Dropdown on Desktop
  try {
    console.log('[Audit] Capturing Component State: Navigation Dropdown...');
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto('https://enhancv.com/', { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(2000);

    // Hover on 'Resume' or 'Tools' nav item
    const navItem = await page.$('nav button, nav a:has-text("Resume"), nav a:has-text("Tools")');
    if (navItem) {
      await navItem.hover();
      await page.waitForTimeout(800);
      const menuPath = path.join(AUDIT_DIR, 'component-states', 'nav_dropdown_active.png');
      await page.screenshot({ path: menuPath });
      manifest.push({
        filename: 'component-states/nav_dropdown_active.png',
        url: 'https://enhancv.com/',
        viewport: '1440x900',
        ui_state: 'Navigation Dropdown Hovered',
        date_captured: new Date().toISOString(),
        status: 'SUCCESS',
      });
      console.log('[Audit] Successfully captured nav_dropdown_active.png');
    }
    await context.close();
  } catch (err) {
    console.warn('[Audit] Could not capture nav dropdown:', err.message);
  }

  // Write manifest JSON
  const manifestPath = path.join(AUDIT_DIR, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
  console.log(`[Audit] Manifest written to ${manifestPath}`);

  await browser.close();
  console.log('[Audit] Enhancement capture session complete.');
})();
