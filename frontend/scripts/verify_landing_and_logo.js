const { chromium } = require('playwright');

(async () => {
  console.log('[Verify] Starting landing & logo verification test...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // 1. Direct open of http://localhost:3000/
  console.log('[Verify] Testing 1: Direct open http://localhost:3000/...');
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const currentUrl1 = page.url();
  console.log(`[Verify] Result 1: URL is ${currentUrl1}`);
  if (currentUrl1 !== 'http://localhost:3000/') {
    throw new Error(`Expected http://localhost:3000/, but got ${currentUrl1}`);
  }

  // 2. Navigate to /templates, then click logo
  console.log('[Verify] Testing 2: Navigating to /templates and clicking logo...');
  await page.goto('http://localhost:3000/templates', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const logoSelector = 'header a[aria-label="Hirevix Home"]';
  await page.waitForSelector(logoSelector);
  await page.click(logoSelector);
  await page.waitForURL('http://localhost:3000/');
  console.log(`[Verify] Result 2: Successfully returned to main landing page: ${page.url()}`);

  // 3. Navigate to /pricing, then click logo
  console.log('[Verify] Testing 3: Navigating to /pricing and clicking logo...');
  await page.goto('http://localhost:3000/pricing', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  await page.waitForSelector(logoSelector);
  await page.click(logoSelector);
  await page.waitForURL('http://localhost:3000/');
  console.log(`[Verify] Result 3: Successfully returned to main landing page: ${page.url()}`);

  await browser.close();
  console.log('[Verify] ALL CHECKS PASSED PERFECTLY!');
})();
