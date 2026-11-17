const { chromium } = require('playwright');
const http = require('http');

(async () => {
  console.log('=== PHASE 1: TOOL AND ACCESS VERIFICATION ===');
  
  // 1. Verify local Hirevix application
  const localCheck = await new Promise((resolve) => {
    http.get('http://localhost:3000', (res) => {
      resolve({ running: true, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ running: false, error: err.message });
    });
  });
  console.log('1. Local Hirevix Server Check:', localCheck);

  // 2. Launch browser & verify navigation, viewport resizing, scroll, and screenshot capture
  console.log('2. Launching Chrome via Playwright...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  // Test Desktop Viewport
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Verify local app navigation
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 });
  console.log('3. Local App Navigated, Title:', await page.title());
  
  // Verify scroll and capture
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.screenshot({ path: 'reference-audit/hirevix-before/verify_desktop_scroll.png' });
  console.log('4. Local App Desktop Screenshot Captured.');

  // Test Mobile Viewport Resizing
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'reference-audit/hirevix-before/verify_mobile.png' });
  console.log('5. Mobile Viewport Resized & Captured.');

  // Check Enhancv accessibility
  console.log('6. Checking Enhancv public accessibility...');
  const enhancvRes = await page.goto('https://enhancv.com/', { waitUntil: 'domcontentloaded', timeout: 35000 });
  console.log('7. Enhancv Status:', enhancvRes.status(), 'Title:', await page.title());

  await browser.close();
  console.log('=== PHASE 1 VERIFICATION COMPLETED SUCCESSFULLY ===');
})();
