import { chromium } from 'playwright';

async function testA11yAndResponsiveness() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const errors = [];

  // Viewports to test
  const viewports = [
    { name: 'Desktop 1440', width: 1440, height: 900 },
    { name: 'Tablet 768', width: 768, height: 1024 },
    { name: 'Mobile 390', width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    
    // Test Signals Preview page
    await page.goto('http://localhost:3000/design/signals', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);

    // Check no horizontal scrollbar / overflow
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    if (hasHorizontalOverflow) {
      errors.push(`[${vp.name}] Horizontal overflow detected on /design/signals`);
    } else {
      console.log(`✔ [${vp.name}] No horizontal overflow on /design/signals`);
    }

    // Check Hotspot Pin buttons on specimen page
    const pinButtons = await page.$$('button[aria-label*="Pin"], button[aria-label*="Hotspot"], button[class*="rounded-full"]');
    if (pinButtons.length > 0) {
      console.log(`✔ [${vp.name}] Found ${pinButtons.length} interactive signal buttons`);
    }

    // Test Landing Home
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);

    const homeOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    if (homeOverflow) {
      errors.push(`[${vp.name}] Horizontal overflow detected on Home /`);
    } else {
      console.log(`✔ [${vp.name}] No horizontal overflow on Home /`);
    }

    // Check images have alt tags or aria-hidden
    const imageA11yIssues = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs.filter(img => !img.hasAttribute('alt') && img.getAttribute('aria-hidden') !== 'true').length;
    });
    if (imageA11yIssues > 0) {
      errors.push(`[${vp.name}] ${imageA11yIssues} images missing alt attribute`);
    } else {
      console.log(`✔ [${vp.name}] All images have alt attributes or aria-hidden`);
    }

    await page.close();
  }

  await browser.close();

  if (errors.length > 0) {
    console.error('Validation completed with issues:', errors);
    process.exit(1);
  } else {
    console.log('\nAll accessibility, responsiveness, and layout verification checks PASSED!');
  }
}

testA11yAndResponsiveness().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});

