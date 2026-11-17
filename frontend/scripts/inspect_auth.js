const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://enhancv.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  
  const signin = page.locator('a:has-text("Sign In"), button:has-text("Sign In")').first();
  const href = await signin.getAttribute('href');
  const text = await signin.innerText();
  console.log('Sign In found:', { href, text });

  // Now click or navigate to it
  if (href) {
    const fullHref = href.startsWith('http') ? href : `https://enhancv.com${href}`;
    console.log('Navigating to fullHref:', fullHref);
    await page.goto(fullHref, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);
    console.log('Arrived at URL:', page.url());
    console.log('Page Title:', await page.title());
    await page.screenshot({ path: 'reference-audit/enhancv/component-states/actual_login_screen.png' });
  }

  await browser.close();
})();
